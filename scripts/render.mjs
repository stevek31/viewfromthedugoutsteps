// Renders the X header and one Instagram card per post to PNG.
// Usage: npm install && npx playwright install chromium && npm run render
import { chromium } from 'playwright';
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatesDir = path.join(root, 'templates');
const postsDir = path.join(root, 'posts');
const outDir = path.join(root, 'out');

function parseFrontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  if (!match) return data;
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return data;
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fill = (html, vals) => html.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in vals ? vals[k] : ''));

// Shrink long values so they stay inside the card.
const statSize = (s) => (s.length <= 5 ? 360 : s.length === 6 ? 300 : s.length === 7 ? 250 : 200);
const headlineSize = (s) => (s.length <= 50 ? 112 : s.length <= 80 ? 92 : 76);

async function shoot(browser, templateFile, vals, width, height, outFile) {
  const tmp = path.join(templatesDir, `.render-${path.basename(outFile, '.png')}.html`);
  const html = fill(await readFile(path.join(templatesDir, templateFile), 'utf8'), vals);
  await writeFile(tmp, html);
  const page = await browser.newPage({ viewport: { width, height } });
  try {
    await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: outFile, clip: { x: 0, y: 0, width, height } });
  } finally {
    await page.close();
    await rm(tmp, { force: true });
  }
  console.log('wrote', path.relative(root, outFile));
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
try {
  await shoot(browser, 'x-header.html', {}, 1500, 500, path.join(outDir, 'x-header.png'));

  const files = (await readdir(postsDir)).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const fm = parseFrontMatter(await readFile(path.join(postsDir, file), 'utf8'));
    const out = path.join(outDir, `${slug}-instagram.png`);
    if (fm.type === 'stat') {
      const stat = fm.stat ?? '';
      await shoot(browser, 'ig-stat.html', {
        label: esc(fm.label || 'Stat of the week'),
        stat: esc(stat),
        statSize: statSize(stat),
        caption: esc(fm.caption),
        source: esc(fm.source),
      }, 1080, 1080, out);
    } else if (fm.type === 'headline') {
      const headline = fm.headline ?? '';
      await shoot(browser, 'ig-headline.html', {
        tag: esc(fm.tag || 'Analysis'),
        headline: esc(headline),
        headlineSize: headlineSize(headline),
      }, 1080, 1080, out);
    } else {
      console.warn(`skipping ${file}: set "type: stat" or "type: headline" in its front matter`);
    }
  }
} finally {
  await browser.close();
}
