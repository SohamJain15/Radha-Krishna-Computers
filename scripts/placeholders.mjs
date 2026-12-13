/**
 * Tiny blurred previews ("LQIP") for every image under src/assets, written to
 * src/data/placeholders.json as { key: dataURI }. <MediaSlot> paints the preview instantly
 * (it is inlined in the HTML) and fades the real photograph in over it.
 *
 * Runs automatically before `dev` and `build` (npm pre-scripts). Only regenerates when an image
 * is newer than the JSON, so it is near-instant on repeat runs.
 */
import { readdir, stat, readFile, writeFile } from 'node:fs/promises';
import { join, relative, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = 'src/assets';
const OUT = 'src/data/placeholders.json';
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.has(extname(e.name).toLowerCase())) out.push(p);
  }
  return out;
}

const files = (await walk(ROOT)).filter((f) => !/\/brands?\//.test(f.replaceAll('\\', '/')));
let existing = {};
let outTime = 0;
try {
  existing = JSON.parse(await readFile(OUT, 'utf8'));
  outTime = (await stat(OUT)).mtimeMs;
} catch {}

const result = {};
let made = 0;
for (const file of files) {
  const key = relative(ROOT, file).replaceAll('\\', '/').replace(/\.[a-z]+$/i, '');
  if (existing[key] && (await stat(file)).mtimeMs < outTime) {
    result[key] = existing[key];
    continue;
  }
  // 20px wide, flattened onto ivory so transparent PNGs don't preview black.
  const buf = await sharp(file)
    .flatten({ background: '#f5f3ec' })
    .resize(20, null, { fit: 'inside' })
    .webp({ quality: 50 })
    .toBuffer();
  result[key] = `data:image/webp;base64,${buf.toString('base64')}`;
  made++;
}

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
if (made || Object.keys(existing).length !== Object.keys(sorted).length) {
  await writeFile(OUT, JSON.stringify(sorted, null, 1) + '\n');
}
console.log(`placeholders: ${Object.keys(sorted).length} images (${made} new)`);
