// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production domain: www.radhekrishnacomputers.in (apex redirects to www on Vercel).
// Set SITE_URL at build time to override.
const site = process.env.SITE_URL ?? 'https://www.radhekrishnacomputers.in';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // Same URL form as the canonical tags: no trailing slash (vercel.json redirects the other).
      serialize: (item) => ({ ...item, url: item.url.length > site.length + 1 ? item.url.replace(/\/$/, '') : item.url }),
    }),
  ],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
});
