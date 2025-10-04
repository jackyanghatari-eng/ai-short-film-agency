import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const POSTS_FILE = path.join(__dirname, 'output', 'latest_posts.json');
const GENERATED_DIR = path.resolve(process.cwd(), 'generated_scripts');

const MAX_SCRIPTS_PER_RUN = parseInt(process.env.MAX_SCRIPTS_PER_RUN ?? '5', 10);

function ensureEnvVar(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(name + ' is required but missing');
  }
  return value;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function safeParse(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return { raw: jsonString, parse_error: error.message };
  }
}

async function loadPosts() {
  const raw = await fs.readFile(POSTS_FILE, 'utf8');
  const posts = JSON.parse(raw);
  return posts.slice(0, MAX_SCRIPTS_PER_RUN);
}

async function callDeepSeekReasoning(post) {
  const openRouterKey = ensureEnvVar('OPENROUTER_API_KEY');
  const body = {
    model: 'deepseek/deepseek-r1',
    messages: [
      {
        role: 'system',
        content: 'You are an AI strategist helping a Thai media team calm fears about artificial intelligence while highlighting practical benefits.'
      },
      {
        role: 'user',
        content: [
          'Source title: ' + post.title,
          'Source link: ' + post.link,
          'Published at: ' + post.publishedAt,
          '',
          'Task: Analyse the article and produce talking points addressing Thai audience fears about AI (job loss, bias, loss of control).',
          'Deliver: bullet list of key concerns, evidence-backed reassurances, and suggestions for Thai-centric success stories or statistics.'
        ].join('\n')
      }
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'deepseek_reasoning',
        schema: {
          type: 'object',
          properties: {
            key_concerns: { type: 'array', items: { type: 'string' } },
            reassurance_points: { type: 'array', items: { type: 'string' } },
            thai_context_examples: { type: 'array', items: { type: 'string' } }
          },
          required: ['key_concerns', 'reassurance_points']
        }
      }
    }
  };

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + openRouterKey,
      'HTTP-Referer': process.env.OPENROUTER_SITE_URL ?? 'https://github.com/your-org',
      'X-Title': process.env.OPENROUTER_TITLE ?? 'ai-video-generator'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error('OpenRouter error: ' + response.status + ' ' + errorText);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? '{}';
}

async function callGeminiScript(reasoning, post) {
  const geminiKey = ensureEnvVar('GEMINI_API_KEY');
  const prompt = [
    'You are a Thai YouTube scriptwriter who reassures viewers that AI tools can improve their daily life and work.',
    'Write the entire script in Thai language.',
    'Structure the script as: Hook (approx 15 seconds), Main Content (3-4 minutes), Call to Action (30 seconds).',
    'Blend the talking points from DeepSeek with the article and add Thai-cultural examples where helpful.',
    '',
    'Article title: ' + post.title,
    'Article link: ' + post.link,
    'Published date: ' + post.publishedAt,
    'DeepSeek summary:',
    reasoning
  ].join('\n');

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + geminiKey;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error('Gemini error: ' + response.status + ' ' + errorText);
  }

  const data = await response.json();
  const output = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  return output.trim();
}

async function writeOutputs(post, reasoning, scriptText) {
  const dateSegment = post.publishedAt.slice(0, 10);
  const targetDir = path.join(GENERATED_DIR, dateSegment);
  await fs.mkdir(targetDir, { recursive: true });
  const slug = slugify(post.title || 'ai-video-script');

  const scriptPath = path.join(targetDir, slug + '.md');
  const metadataPath = path.join(targetDir, slug + '.metadata.json');

  const header = '---\n'
    + 'title: ' + post.title + '\n'
    + 'source: ' + post.link + '\n'
    + 'date: ' + post.publishedAt + '\n'
    + '---\n\n';
  await fs.writeFile(scriptPath, header + scriptText + '\n', 'utf8');

  const metadata = {
    source: post,
    reasoning: typeof reasoning === 'string' ? safeParse(reasoning) : reasoning,
    generated_at: new Date().toISOString()
  };
  await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2), 'utf8');
  return { scriptPath, metadataPath };
}

async function main() {
  const posts = await loadPosts();
  if (!posts.length) {
    console.log('No posts found in the last period.');
    return;
  }

  console.log('Generating scripts for ' + posts.length + ' posts...');

  for (const post of posts) {
    try {
      const reasoning = await callDeepSeekReasoning(post);
      const scriptText = await callGeminiScript(reasoning, post);
      const result = await writeOutputs(post, reasoning, scriptText);
      console.log('[OK] Generated script for ' + post.title);
      console.log('  - Script: ' + path.relative(process.cwd(), result.scriptPath));
      console.log('  - Metadata: ' + path.relative(process.cwd(), result.metadataPath));
    } catch (error) {
      console.error('[ERROR] Failed to generate script for ' + post.title + ': ' + error.message);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
