import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GENERATED_DIR = path.resolve(process.cwd(), 'generated_scripts');
const RENDERS_DIR = path.resolve(process.cwd(), 'render_queue');

function ensureEnvVar(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required but missing`);
  }
  return value;
}

function stripFrontMatter(markdown) {
  if (markdown.startsWith('---')) {
    const end = markdown.indexOf('\n---', 3);
    if (end !== -1) {
      return markdown.slice(end + 4).trim();
    }
  }
  return markdown.trim();
}

async function collectScripts(limit) {
  try {
    const entries = await fs.readdir(GENERATED_DIR, { withFileTypes: true });
    const folders = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => new Date(b) - new Date(a));

    const results = [];

    for (const folder of folders) {
      const folderPath = path.join(GENERATED_DIR, folder);
      const files = await fs.readdir(folderPath);
      for (const file of files.filter((name) => name.endsWith('.md'))) {
        const scriptPath = path.join(folderPath, file);
        const metadataPath = scriptPath.replace('.md', '.metadata.json');
        results.push({ folder, scriptPath, metadataPath });
        if (results.length >= limit) {
          return results;
        }
      }
    }

    return results;
  } catch (error) {
    console.error('Unable to scan generated scripts:', error.message);
    return [];
  }
}

async function callHeyGenRender(scriptPath) {
  const apiKey = ensureEnvVar('HEYGEN_API_KEY');
  const avatarId = ensureEnvVar('HEYGEN_AVATAR_ID');
  const voiceId = ensureEnvVar('HEYGEN_VOICE_ID');
  const groupId = process.env.HEYGEN_GROUP_ID;

  const rawScript = await fs.readFile(scriptPath, 'utf8');
  const finalScript = stripFrontMatter(rawScript);

  const body = {
    avatar_id: avatarId,
    voice_id: voiceId,
    video_inputs: [
      {
        input_text: finalScript,
        input_text_format: 'plain_text'
      }
    ],
    dimension: '1080p',
    test: false
  };

  if (groupId) {
    body.avatar_group_id = groupId;
  }

  const response = await fetch('https://api.heygen.com/v1/video/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Api-Key': apiKey
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HeyGen error: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  return data.data?.task_id;
}

async function pollHeyGen(taskId) {
  const apiKey = ensureEnvVar('HEYGEN_API_KEY');
  const statusUrl = `https://api.heygen.com/v1/video/status?task_id=${taskId}`;

  while (true) {
    const response = await fetch(statusUrl, {
      headers: {
        'X-Api-Key': apiKey
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HeyGen status error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const status = data.data?.status ?? 'unknown';

    if (status === 'completed') {
      return data.data.video_url;
    }

    if (status === 'failed') {
      throw new Error('HeyGen rendering failed');
    }

    console.log('Waiting for HeyGen render...', status);
    await new Promise((resolve) => setTimeout(resolve, 10000));
  }
}

async function downloadVideo(url, destination) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Download error: ${response.status} ${response.statusText}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(destination, buffer);
}

async function main() {
  const maxRenders = parseInt(process.env.MAX_RENDERS_PER_RUN ?? '2', 10);
  const scripts = await collectScripts(maxRenders);

  if (!scripts.length) {
    console.log('No scripts found to render.');
    return;
  }

  await fs.mkdir(RENDERS_DIR, { recursive: true });

  for (const entry of scripts) {
    const { scriptPath } = entry;
    console.log(`Submitting script to HeyGen: ${scriptPath}`);

    try {
      const taskId = await callHeyGenRender(scriptPath);
      if (!taskId) {
        throw new Error('Task ID missing in HeyGen response');
      }

      const videoUrl = await pollHeyGen(taskId);
      const fileName = `${path.basename(scriptPath, '.md')}.mp4`;
      const outputPath = path.join(RENDERS_DIR, fileName);
      await downloadVideo(videoUrl, outputPath);
      console.log(`? Video saved to ${outputPath}`);
    } catch (error) {
      console.error(`? Failed to render ${scriptPath}: ${error.message}`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

