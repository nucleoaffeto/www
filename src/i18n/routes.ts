// Idiomas e endereços (URLs) do site. Usado pelas páginas, pelo cabeçalho (troca de idioma),
// pelo <head> (hreflang) e pelo astro.config.mjs (sitemap com as versões de cada página).
//
// Português é o padrão e fica sem prefixo (/sobre/); inglês em /en/ e espanhol (Espanha) em /es/.
// Os endereços são traduzidos: /sobre/ ⇄ /en/about/ ⇄ /es/sobre-nosotros/.

export const LOCALES = ['pt-BR', 'en-US', 'es-ES'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt-BR';

export const LOCALE_INFO: Record<Locale, {
  /** Prefixo do endereço ('' = sem prefixo) */
  prefix: string;
  /** Nome do idioma no próprio idioma (aparece no seletor de bandeiras) */
  label: string;
  /** Bandeira exibida no seletor */
  flag: 'br' | 'us' | 'es';
  /** Valor de og:locale */
  ogLocale: string;
  /** Idioma do mapa do Google */
  mapLang: string;
}> = {
  'pt-BR': { prefix: '', label: 'Português', flag: 'br', ogLocale: 'pt_BR', mapLang: 'pt-BR' },
  'en-US': { prefix: 'en', label: 'English', flag: 'us', ogLocale: 'en_US', mapLang: 'en' },
  'es-ES': { prefix: 'es', label: 'Español', flag: 'es', ogLocale: 'es_ES', mapLang: 'es' },
};

/** 'offline' = página exibida pelo service worker quando não há internet (fora do sitemap e do Google). */
export type PageKey = 'home' | 'about' | 'services' | 'contact' | 'offline';

const PAGE_SLUGS: Record<PageKey, Record<Locale, string>> = {
  home: { 'pt-BR': '', 'en-US': '', 'es-ES': '' },
  about: { 'pt-BR': 'sobre', 'en-US': 'about', 'es-ES': 'sobre-nosotros' },
  services: { 'pt-BR': 'servicos', 'en-US': 'services', 'es-ES': 'servicios' },
  contact: { 'pt-BR': 'contato', 'en-US': 'contact', 'es-ES': 'contacto' },
  offline: { 'pt-BR': 'offline', 'en-US': 'offline', 'es-ES': 'offline' },
};

const SPECIALTY_BASE: Record<Locale, string> = { 'pt-BR': 'especialidade', 'en-US': 'specialty', 'es-ES': 'especialidad' };

/** Chave interna de cada especialidade = endereço em português (não muda). */
export const SPECIALTY_KEYS = [
  'avaliacao-neuropsicologica',
  'tdah-autismo',
  'psicoterapia',
  'avaliacao-psicologica',
  'adi-r',
  'escala-labirinto',
  'avaliacao-concursos',
  'reabilitacao-cognitiva',
  'avaliacao-cirurgias',
] as const;
export type SpecialtyKey = (typeof SPECIALTY_KEYS)[number];

const SPECIALTY_SLUGS: Record<SpecialtyKey, Record<Locale, string>> = {
  'avaliacao-neuropsicologica': { 'pt-BR': 'avaliacao-neuropsicologica', 'en-US': 'neuropsychological-assessment', 'es-ES': 'evaluacion-neuropsicologica' },
  'tdah-autismo': { 'pt-BR': 'tdah-autismo', 'en-US': 'adhd-autism', 'es-ES': 'tdah-autismo' },
  psicoterapia: { 'pt-BR': 'psicoterapia', 'en-US': 'psychotherapy', 'es-ES': 'psicoterapia' },
  'avaliacao-psicologica': { 'pt-BR': 'avaliacao-psicologica', 'en-US': 'psychological-assessment', 'es-ES': 'evaluacion-psicologica' },
  'adi-r': { 'pt-BR': 'adi-r', 'en-US': 'adi-r', 'es-ES': 'adi-r' },
  'escala-labirinto': { 'pt-BR': 'escala-labirinto', 'en-US': 'labirinto-scale', 'es-ES': 'escala-labirinto' },
  'avaliacao-concursos': { 'pt-BR': 'avaliacao-concursos', 'en-US': 'civil-service-exam-assessment', 'es-ES': 'evaluacion-oposiciones' },
  'reabilitacao-cognitiva': { 'pt-BR': 'reabilitacao-cognitiva', 'en-US': 'cognitive-rehabilitation', 'es-ES': 'rehabilitacion-cognitiva' },
  'avaliacao-cirurgias': { 'pt-BR': 'avaliacao-cirurgias', 'en-US': 'pre-surgery-assessment', 'es-ES': 'evaluacion-prequirurgica' },
};

/** Uma página do site, independente do idioma. */
export type Route = { page: PageKey } | { specialty: SpecialtyKey };

/** Endereço da página no idioma, sempre com barra final. Ex.: pathFor('en-US', { page: 'about' }) → '/en/about/' */
export function pathFor(locale: Locale, route: Route): string {
  const parts = [LOCALE_INFO[locale].prefix];
  if ('page' in route) parts.push(PAGE_SLUGS[route.page][locale]);
  else parts.push(SPECIALTY_BASE[locale], SPECIALTY_SLUGS[route.specialty][locale]);
  const path = parts.filter(Boolean).join('/');
  return path ? `/${path}/` : '/';
}

/** A mesma página nos três idiomas (para o seletor de idioma e as tags hreflang). */
export function alternatesFor(route: Route): { locale: Locale; path: string }[] {
  return LOCALES.map((locale) => ({ locale, path: pathFor(locale, route) }));
}

/** Todas as páginas × idiomas (para gerar as rotas e o sitemap). */
export function allRoutes(): { locale: Locale; route: Route; path: string }[] {
  const routes: Route[] = [
    ...(Object.keys(PAGE_SLUGS) as PageKey[]).map((page) => ({ page })),
    ...SPECIALTY_KEYS.map((specialty) => ({ specialty })),
  ];
  return routes.flatMap((route) => LOCALES.map((locale) => ({ locale, route, path: pathFor(locale, route) })));
}
