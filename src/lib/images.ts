/**
 * Central image registry.
 *
 * Every image under src/assets is addressable by a key: its path without the extension.
 *   src/assets/categories/monitors.jpg  →  'categories/monitors'
 *   src/assets/products/dell-se2426h.webp → 'products/dell-se2426h'
 *   src/assets/shop/storefront.jpg       →  'shop/storefront'
 *
 * To add a photograph later, drop a file with the right name into that folder. No markup changes:
 * <MediaSlot> picks it up at build time and serves responsive AVIF/WebP; until then it shows
 * a designed placeholder at the same aspect ratio.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

const registry = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const key = path.replace(/^\/src\/assets\//, '').replace(/\.[a-z]+$/i, '');
  registry.set(key, mod.default);
}

export function getImage(key: string): ImageMetadata | undefined {
  return registry.get(key);
}

export function hasImage(key: string): boolean {
  return registry.has(key);
}
