// Dados estruturados (JSON-LD, schema.org) para buscadores, no idioma da página.
// Montados a partir de site.ts e src/i18n — não repita informação aqui.
import { SITE, SERVICES } from './site.ts';
import { useTranslations, pathFor, type Locale } from '../i18n/index.ts';

const abs = (path: string) => new URL(path, SITE.url).href;

/** Clínica (negócio local): nome, contato, endereço, horário, redes e especialidades. Usado na página inicial. */
export function clinicSchema(locale: Locale) {
  const t = useTranslations(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': abs('/#clinica'),
    name: SITE.name,
    alternateName: 'Affeto Núcleo de Neurodesenvolvimento',
    description: t.meta.clinicDescription,
    inLanguage: locale,
    url: abs(pathFor(locale, { page: 'home' })),
    logo: abs('/img/logos/logo-nucleo-affeto-horizontal-300x101.png'),
    image: abs(SITE.ogImage[locale]),
    telephone: SITE.phoneHref.replace('tel:', ''),
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Dr. João Guilhermino, 429, 5º andar, sala 51 - Edifício Saint James',
      addressLocality: 'São José dos Campos',
      addressRegion: 'SP',
      postalCode: SITE.address.cep,
      addressCountry: 'BR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: { '@type': 'City', name: 'São José dos Campos' },
    sameAs: [SITE.socials.instagram, SITE.socials.facebook, SITE.socials.linkedin],
    availableService: SERVICES.map((s) => ({
      '@type': 'MedicalProcedure',
      name: t.specialties[s.key].title,
      description: t.specialties[s.key].subtitle,
      url: abs(pathFor(locale, { specialty: s.key })),
    })),
  };
}

/** Trilha de navegação (breadcrumb) — ex.: Início › Especialidades › ADI-R */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}
