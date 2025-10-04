import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GENERATED_DIR = path.resolve(process.cwd(), 'generated_scripts');
const AUDIO_DIR = path.resolve(process.cwd(), 'voice_renders');
const DIDAUDIO_DIR = path.resolve(process.cwd(), 'did_audio');

function ensureEnvVar(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(${name} is required but missing);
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

async function collectLatestScript() {
  const entries = await fs.readdir(GENERATED_DIR, { withFileTypes: true });
  const folders = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => new Date(b) - new Date(a));

  for (const folder of folders) {
    const folderPath = path.join(GENERATED_DIR, folder);
    const files = await fs.readdir(folderPath);
    const mdFiles = files.filter((name) => name.endsWith('.md'));
    if (mdFiles.length) {
      const scriptFile = mdFiles[0];
      return path.join(folderPath, scriptFile);
    }
  }

  throw new Error('No scripts found in generated_scripts');
}

async function renderVoiceWithElevenLabs(script) {
  const apiKey = ensureEnvVar('ELEVENLABS_API_KEY');
  const voiceId = ensureEnvVar('ELEVENLABS_VOICE_ID');
  await fs.mkdir(AUDIO_DIR, { recursive: true });

  const payload = {
    text: script,
    voice_settings: {
      stability: 0.45,
      similarity_boost: 0.7,
      style: 0.4
    }
  };

  const response = await fetch(https://api.elevenlabs.io/v1/text-to-speech/, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': apiKey
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(ElevenLabs error:  );
  }

  const audioBuffer = Buffer.from(await response.arrayBuffer());
  const filePath = path.join(AUDIO_DIR, oice_.mp3);
  await fs.writeFile(filePath, audioBuffer);
  return filePath;
}

async function renderVideoWithDID(audioPath, scriptSummary) {
  const apiKey = ensureEnvVar('DID_API_KEY');
  const secret = ensureEnvVar('DID_API_SECRET');
  const avatar = ensureEnvVar('DID_AVATAR_ID');
  await fs.mkdir(DIDAUDIO_DIR, { recursive: true });

  const audioData = await fs.readFile(audioPath);
  const audioBase64 = audioData.toString('base64');

  const payload = {
    script: {
      type: 'audio',
      audio: audioBase64,
      subtitles: 'false'
    },
    config: {
      result_format: 'mp4',
      fluent: true
    },
    presenter_id: avatar,
    title: scriptSummary.slice(0, 40)
  };

  const response = await fetch('https://api.d-id.com/talks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Basic ' + Buffer.from(${apiKey}:).toString('base64')
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(D-ID create error:  );
  }

  const { id } = await response.json();
  const statusUrl = https://api.d-id.com/talks/;

  while (true) {
    const poll = await fetch(statusUrl, {
      headers: {
        'Authorization': 'Basic ' + Buffer.from(${apiKey}:).toString('base64')
      }
    });

    if (!poll.ok) {
      const errorText = await poll.text();
      throw new Error(D-ID status error:  );
    }

    const data = await poll.json();
    if (data.result_url) {
      const resultResponse = await fetch(data.result_url);
      if (!resultResponse.ok) {
        throw new Error(Download error: );
      }
      const buffer = Buffer.from(await resultResponse.arrayBuffer());
      const fileName = did_.mp4;
      const outputPath = path.join(DIDAUDIO_DIR, fileName);
      await fs.writeFile(outputPath, buffer);
      return outputPath;
    }

    if (data.status === 'error') {
      throw new Error(D-ID render failed: );
    }

    await new Promise((resolve) => setTimeout(resolve, 8000));
  }
}

async function main() {
  const scriptPath = await collectLatestScript();
  const raw = await fs.readFile(scriptPath, 'utf8');
  const script = stripFrontMatter(raw);
  const summary = script.split('\n').slice(0, 2).join(' ');

  console.log('Rendering voice with ElevenLabs...');
  const audioPath = await renderVoiceWithElevenLabs(script);
  console.log('Voice saved to', audioPath);

  console.log('Sending to D-ID avatar...');
  const videoPath = await renderVideoWithDID(audioPath, summary);
  console.log('Video saved to', videoPath);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
