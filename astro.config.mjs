// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production domain is not yet confirmed by the client; the profile lists radhekrishnacomputers.in.
// Set SITE_URL at build time to override.
const site = process.env.SITE_URL ?? 'https://www.radhekrishnacomputers.in';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
});
