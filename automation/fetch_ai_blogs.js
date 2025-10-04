import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseStringPromise } from 'xml2js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.join(__dirname, 'output');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'latest_posts.json');

const FEEDS = [
  {
    source: 'deepmind-blog',
    url: 'https://www.deepmind.com/blog/rss.xml',
  },
  {
    source: 'google-ai-blog',
    url: 'https://blog.google/technology/ai/rss/',
  },
];

const MAX_ITEMS_PER_FEED = 10;
const DAYS_BACK = 30;

function stripHtml(html = '') {
  return html.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').replace(/\s+/g, ' ').trim();
}

async function parseFeed(feed) {
  const response = await fetch(feed.url, {
    headers: {
      'User-Agent': 'video-automation-script/1.0 (+https://github.com/your-org)'
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch feed ${feed.url}: ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();
  const parsed = await parseStringPromise(xml, { explicitArray: false, mergeAttrs: true });
  const items = parsed?.rss?.channel?.item ?? [];
  return Array.isArray(items) ? items : [items];
}

function normaliseItem(feed, item) {
  const publishedAt = item.pubDate ? new Date(item.pubDate) : new Date();
  return {
    source: feed.source,
    title: item.title ?? 'Untitled',
    link: item.link,
    publishedAt: publishedAt.toISOString(),
    summary: stripHtml(item.description ?? item['content:encoded'] ?? ''),
    guid: item.guid?._ ?? item.guid ?? item.link,
  };
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - DAYS_BACK);

  const allEntries = [];

  for (const feed of FEEDS) {
    try {
      const items = await parseFeed(feed);
      const processed = items
        .map((item) => normaliseItem(feed, item))
        .filter((entry) => new Date(entry.publishedAt) >= cutoff)
        .slice(0, MAX_ITEMS_PER_FEED);

      allEntries.push(...processed);
    } catch (error) {
      console.error(`Error processing feed ${feed.source}:`, error.message);
    }
  }

  const uniqueEntries = Array.from(new Map(allEntries.map((item) => [item.guid ?? item.link, item])).values());
  uniqueEntries.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  await fs.writeFile(OUTPUT_FILE, JSON.stringify(uniqueEntries, null, 2), 'utf8');
  console.log(`Saved ${uniqueEntries.length} posts to ${OUTPUT_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

