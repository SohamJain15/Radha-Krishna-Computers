/**
 * Normalise manufacturer packshots into src/assets/products/<product id>.jpg.
 *
 *   node scripts/import-product-photos.mjs <folder>
 *
 * <folder> holds downloaded images named <product id>.<anything>. Each one is flattened onto
 * white, trimmed of its empty border, given even padding and capped at 1400px, so every product
 * sits the same way in the catalogue (MediaSlot fit="contain"). Record where each photo came from
 * in scripts/product-photo-sources.json.
 */
import { readdirSync, mkdirSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const [dir] = process.argv.slice(2);
if (!dir) {
  console.error('usage: node scripts/import-product-photos.mjs <folder>');
  process.exit(1);
}
const OUT = 'src/assets/products';
mkdirSync(OUT, { recursive: true });

for (const file of readdirSync(dir).sort()) {
  const id = parse(file).name;
  if (!/^[a-z0-9-]+$/.test(id) || /\.html?$/i.test(file)) continue;
  try {
    const flat = await sharp(join(dir, file)).flatten({ background: '#ffffff' }).toBuffer();
    const trimmed = await sharp(flat).trim({ background: '#ffffff', threshold: 12 }).toBuffer({ resolveWithObject: true });
    const { width, height } = trimmed.info;
    const pad = Math.round(Math.max(width, height) * 0.08);
    await sharp(trimmed.data)
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background: '#ffffff' })
      .resize(1400, 1400, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(join(OUT, `${id}.jpg`));
    const meta = await sharp(join(OUT, `${id}.jpg`)).metadata();
    console.log(`${id}: ${meta.width}×${meta.height}`);
  } catch (e) {
    console.error(`${id}: skipped (${e.message})`);
  }
}
