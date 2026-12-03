// Dados do site que NÃO mudam com o idioma (contato, imagens, ícones).
// Textos ficam em src/i18n/ (pt.ts, en.ts, es.ts); endereços das páginas em src/i18n/routes.ts.
import type { Locale, SpecialtyKey } from '../i18n/routes.ts';

export const SITE = {
  name: 'Núcleo Affeto',
  url: 'https://nucleoaffeto.com',
  gtmId: 'GTM-PBJKNGCH', // também em public/js/gtm.js
  // Google Search Console — cole aqui só o valor do content da tag de verificação
  // (<meta name="google-site-verification" content="ESTE_VALOR">). Vazio = tag não é gerada.
  // Alternativa sem código: verificar pelo Google Tag Manager (método "Google Tag Manager" no Search Console).
  googleSiteVerification: '',
  // Imagem exibida ao compartilhar links (WhatsApp, redes sociais) — 1200x630, uma por idioma
  ogImage: {
    'pt-BR': '/img/compartilhamento/nucleo-affeto.jpg',
    'en-US': '/img/compartilhamento/nucleo-affeto-en.jpg',
    'es-ES': '/img/compartilhamento/nucleo-affeto-es.jpg',
  } satisfies Record<Locale, string>,
  whatsapp: 'https://wa.me/5512988441266',
  phone: '(12) 98844-1266',
  /** Formato internacional, exibido nas versões em inglês e espanhol */
  phoneIntl: '+55 12 98844-1266',
  phoneHref: 'tel:+5512988441266',
  email: 'contato@nucleoaffeto.com.br',
  address: {
    street: 'Av. Dr. João Guilhermino, 429',
    unit: '5º andar, sala 51',
    line1: 'Av. Dr. João Guilhermino, 429, 5º andar, sala 51',
    line2: 'Edifício Saint James — Centro',
    city: 'São José dos Campos - SP',
    cep: '12210-907',
  },
  socials: {
    facebook: 'https://www.facebook.com/affetonucleodeneurodesenvolvimento',
    instagram: 'https://www.instagram.com/nucleoaffeto',
    linkedin: 'https://www.linkedin.com/in/affeto',
  },
};

/** Telefone no formato do idioma (nacional em português, internacional nos demais). */
export const phoneFor = (locale: Locale) => (locale === 'pt-BR' ? SITE.phone : SITE.phoneIntl);

export type LineIcon =
  | 'bulb' | 'puzzle' | 'chat' | 'clipboard' | 'users' | 'search' | 'document' | 'refresh' | 'shield'
  | 'pencil' | 'chart' | 'target' | 'briefcase' | 'map' | 'scale' | 'cog' | 'smile' | 'user' | 'home' | 'trending';

/** Especialidades na ordem de exibição. home = aparece na página inicial. */
export const SERVICES: { key: SpecialtyKey; icon: LineIcon; home?: boolean }[] = [
  { key: 'avaliacao-neuropsicologica', icon: 'bulb', home: true },
  { key: 'tdah-autismo', icon: 'puzzle', home: true },
  { key: 'psicoterapia', icon: 'chat', home: true },
  { key: 'avaliacao-psicologica', icon: 'clipboard', home: true },
  { key: 'adi-r', icon: 'users', home: true },
  { key: 'escala-labirinto', icon: 'search', home: true },
  { key: 'avaliacao-concursos', icon: 'document' },
  { key: 'reabilitacao-cognitiva', icon: 'refresh' },
  { key: 'avaliacao-cirurgias', icon: 'shield' },
];

/** Ícones de linha das etapas de cada especialidade, na mesma ordem dos textos em src/i18n (topics).
 *  O ícone do topo da página e da lista "Outras especialidades" é o mesmo do card (SERVICES). */
export const SPECIALTY_TOPIC_ICONS: Record<SpecialtyKey, LineIcon[]> = {
  'avaliacao-neuropsicologica': ['pencil', 'puzzle', 'document'],
  'tdah-autismo': ['chart', 'target', 'users'],
  psicoterapia: ['smile', 'user', 'home'],
  'avaliacao-psicologica': ['map', 'briefcase'],
  'adi-r': ['chat', 'users', 'refresh'],
  'escala-labirinto': ['smile', 'chart'],
  'avaliacao-concursos': ['target', 'bulb', 'document'],
  'reabilitacao-cognitiva': ['trending', 'cog', 'home'],
  'avaliacao-cirurgias': ['scale', 'bulb', 'document'],
};

/** Fotos da galeria (textos alternativos em src/i18n → gallery.alts, mesma ordem). */
export const GALLERY_IMAGES = [
  '/img/clinica/profissional-estante.webp',
  '/img/clinica/sala-de-espera.webp',
  '/img/clinica/sala-atendimento-sofa.webp',
  '/img/clinica/mesa-de-trabalho.webp',
  '/img/clinica/mesa-branca.webp',
  '/img/clinica/poltrona-tapete.webp',
  '/img/clinica/poltrona-aqui-tem-amor.webp',
  '/img/clinica/detalhe-estante.webp',
];

/** Mosaico de fotos da home (textos alternativos em home.photoAlts, mesma ordem). */
export const HOME_PHOTOS = [
  { cls: 'aph-tall', src: '/img/clinica/foto-da-clinica.webp' },
  { cls: 'aph-short', src: '/img/clinica/foto-da-clinica-1.webp' },
  { cls: 'aph-short', src: '/img/clinica/foto-da-clinica-2.webp', imgCls: 'aph-img-top' },
];

/** Ícones dos destaques de "Quem somos" (textos em home.pillars, mesma ordem). */
export const PILLAR_ICONS = ['heart', 'badge', 'link'] as const;

/** Fotos da equipe (textos em about.team, mesma ordem). */
export const TEAM_PHOTOS = [
  '/img/equipe/thais.webp',
  '/img/equipe/marcelo.webp',
  '/img/equipe/clara.webp',
  '/img/equipe/aline.webp',
  '/img/equipe/amanda.webp',
];

/** Convênios (nomes próprios, iguais em todos os idiomas). */
export const CONVENIOS = [
  { src: '/img/convenios/unimed.webp', name: 'Unimed' },
  { src: '/img/convenios/sulamerica.webp', name: 'SulAmérica' },
  { src: '/img/convenios/bradesco.webp', name: 'Bradesco Saúde' },
  { src: '/img/convenios/porto.webp', name: 'Porto Seguro' },
  { src: '/img/convenios/mediservice.webp', name: 'Mediservice' },
];
