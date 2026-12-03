// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { allRoutes, alternatesFor, DEFAULT_LOCALE } from './src/i18n/routes.ts';

const SITE = 'https://nucleoaffeto.com';

// Para cada endereço, as versões nos outros idiomas (os endereços são traduzidos,
// então o sitemap não consegue descobrir sozinho que /sobre/ = /en/about/).
const alternatesByUrl = new Map(
  allRoutes().map(({ route, path }) => [
    new URL(path, SITE).href,
    alternatesFor(route).map((a) => ({ lang: a.locale, url: new URL(a.path, SITE).href })),
  ]),
);

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // URLs oficiais terminam com "/" (é como o GitHub Pages serve as páginas, sem redirecionamento)
  trailingSlash: 'always',
  // Idiomas: português (padrão, sem prefixo), inglês (/en/) e espanhol da Espanha (/es/).
  // Endereços traduzidos e textos ficam em src/i18n/.
  i18n: {
    locales: [DEFAULT_LOCALE, { path: 'en', codes: ['en-US'] }, { path: 'es', codes: ['es-ES'] }],
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // A página "sem conexão" (usada pelo service worker) não vai para o sitemap
      filter: (page) => !/\/offline\/$/.test(page),
      serialize(item) {
        const links = alternatesByUrl.get(item.url);
        return links ? { ...item, links } : item;
      },
    }),
  ],
});
