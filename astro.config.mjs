// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://nucleoaffeto.com',
  // URLs oficiais terminam com "/" (é como o GitHub Pages serve as páginas, sem redirecionamento)
  trailingSlash: 'always',
  integrations: [sitemap()],
});