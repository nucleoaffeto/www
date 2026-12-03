// Dados estruturados (JSON-LD, schema.org) para buscadores.
// Montados a partir de site.ts e especialidades.ts — não repita informação aqui.
import { SITE, SERVICES } from './site';
import { ESPECIALIDADES } from './especialidades';

const abs = (path: string) => new URL(path, SITE.url).href;

/** Clínica (negócio local): nome, contato, endereço, horário, redes e especialidades. Usado na home. */
export function clinicSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': abs('/#clinica'),
    name: SITE.name,
    alternateName: 'Affeto Núcleo de Neurodesenvolvimento',
    description:
      'Núcleo de Neurodesenvolvimento em São José dos Campos especializado em Avaliação Neuropsicológica, investigação de Autismo (TEA) e TDAH, e psicoterapia para crianças, adolescentes e adultos.',
    url: abs('/'),
    logo: abs('/img/logos/logo-nucleo-affeto-horizontal-300x101.png'),
    image: abs(SITE.ogImage),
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
      name: ESPECIALIDADES[s.slug]?.title ?? s.title,
      description: ESPECIALIDADES[s.slug]?.subtitle ?? s.description,
      url: abs(`/especialidade/${s.slug}/`),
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
