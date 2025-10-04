import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GENERATED_DIR = path.resolve(process.cwd(), 'generated_scripts');
const AMBIENT_DIR = path.resolve(process.cwd(), 'ambient_audio');

function ensureEnvVar(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(name + ' is required but missing');
  }
  return value;
}

async function collectKeywords(limit = 5) {
  try {
    const datedDirs = await fs.readdir(GENERATED_DIR, { withFileTypes: true });
    const folders = datedDirs
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => new Date(b) - new Date(a));

    const keywords = new Set();

    for (const folder of folders) {
      const folderPath = path.join(GENERATED_DIR, folder);
      const files = await fs.readdir(folderPath);
      for (const file of files) {
        if (file.endsWith('.metadata.json')) {
          const metadataPath = path.join(folderPath, file);
          const raw = await fs.readFile(metadataPath, 'utf8');
          const metadata = JSON.parse(raw);
          const title = metadata?.source?.title ?? '';
          const summary = metadata?.reasoning?.reassurance_points ?? [];
          if (title) keywords.add(title.split(' ')[0]);
          for (const point of summary) {
            const word = String(point).split(' ')[0];
            if (word) keywords.add(word);
          }
        }
      }
      if (keywords.size >= limit) break;
    }

    return Array.from(keywords).slice(0, limit);
  } catch (error) {
    console.error('Failed to gather keywords:', error.message);
    return [];
  }
}

async function searchFreesound(term) {
  const clientId = ensureEnvVar('FREESOUND_CLIENT_ID');
  const apiKey = ensureEnvVar('FREESOUND_API_KEY');
  const response = await fetch(https://freesound.org/apiv2/search/text/?query=&page_size=3, {
    headers: {
      'Authorization': 'Token ' + apiKey,
      'User-Agent': 'ai-video-generator (contact: you@example.com)'
    }
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error('Freesound search error: ' + response.status + ' ' + errorText);
  }

  const data = await response.json();
  return data.results ?? [];
}

async function downloadPreview(sound, targetDir) {
  const url = sound.previews?.['preview-hq-mp3'] ?? sound.previews?.['preview-lq-mp3'];
  if (!url) {
    return null;
  }

  const filename = ${sound.id}_.mp3;
  const targetPath = path.join(targetDir, filename);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Freesound download error: ' + response.status + ' ' + response.statusText);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(targetPath, buffer);
  return targetPath;
}

async function main() {
  const keywords = await collectKeywords(parseInt(process.env.FREESOUND_KEYWORD_LIMIT ?? '3', 10));
  if (!keywords.length) {
    console.log('No keywords available for ambient search.');
    return;
  }

  await fs.mkdir(AMBIENT_DIR, { recursive: true });

  for (const keyword of keywords) {
    console.log('Searching ambience for:', keyword);
    try {
      const results = await searchFreesound(keyword);
      if (!results.length) {
        console.log('No results for', keyword);
        continue;
      }
      const topResult = results[0];
      const savedPath = await downloadPreview(topResult, AMBIENT_DIR);
      if (savedPath) {
        console.log('? Downloaded ambience to', savedPath);
      }
    } catch (error) {
      console.error('? Freesound fetch failed for', keyword, error.message);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
