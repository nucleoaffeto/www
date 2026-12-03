export const SITE = {
  name: 'Núcleo Affeto',
  url: 'https://nucleoaffeto.com',
  gtmId: 'GTM-PBJKNGCH', // também em public/js/gtm.js
  // Google Search Console — cole aqui só o valor do content da tag de verificação
  // (<meta name="google-site-verification" content="ESTE_VALOR">). Vazio = tag não é gerada.
  // Alternativa sem código: verificar pelo Google Tag Manager (método "Google Tag Manager" no Search Console).
  googleSiteVerification: '',
  // Imagem exibida ao compartilhar links (WhatsApp, redes sociais) — 1200x630
  ogImage: '/img/compartilhamento/nucleo-affeto.jpg',
  ogImageAlt: 'Núcleo Affeto — Núcleo de Neurodesenvolvimento em São José dos Campos',
  whatsapp: 'https://wa.me/5512988441266',
  phone: '(12) 98844-1266',
  phoneHref: 'tel:+5512988441266',
  email: 'contato@nucleoaffeto.com.br',
  address: {
    line1: 'Av. Dr. João Guilhermino, 429 5°andar, sala 51',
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

export const NAV = [
  { href: '/', label: 'Início' },
  { href: '/sobre/', label: 'A Clínica' },
  { href: '/servicos/', label: 'Especialidades' },
  { href: '/contato/', label: 'Contato' },
];

export interface Service {
  slug: string;
  icon: string;
  iconClass: string;
  title: string;
  short: string;
  description: string;
  formOption: string;
  home?: boolean;
}

export const SERVICES: Service[] = [
  {
    slug: 'avaliacao-neuropsicologica',
    icon: '🧠',
    iconClass: 'srv-icon-1',
    title: 'Avaliação Neuropsicológica',
    short: 'Av. Neuropsicológica',
    description: 'Mapeamento completo das funções cognitivas para diagnóstico claro e plano de intervenção eficaz.',
    formOption: 'Avaliação Neuropsicológica',
    home: true,
  },
  {
    slug: 'tdah-autismo',
    icon: '🧩',
    iconClass: 'srv-icon-2',
    title: 'Investigação de Autismo, TDAH, TOD, Altas Habilidades, Transtornos de Aprendizagem e outros',
    short: 'TDAH e Autismo',
    description: 'Protocolos baseados em evidências para investigação aprofundada de condições do neurodesenvolvimento.',
    formOption: 'Investigação de TDAH e Autismo',
    home: true,
  },
  {
    slug: 'psicoterapia',
    icon: '💬',
    iconClass: 'srv-icon-3',
    title: 'Psicoterapia infantil e adulto',
    short: 'Psicoterapia',
    description: 'Espaço seguro de escuta e acolhimento para o autoconhecimento e desenvolvimento emocional.',
    formOption: 'Psicoterapia Infantil e Adulto',
    home: true,
  },
  {
    slug: 'avaliacao-psicologica',
    icon: '📋',
    iconClass: 'srv-icon-4',
    title: 'Avaliação Psicológica e Psicoprofissional',
    short: 'Av. Psicológica',
    description: 'Avaliações precisas para perfis profissionais, orientação vocacional e autoconhecimento.',
    formOption: 'Avaliação Psicológica',
    home: true,
  },
  {
    slug: 'adi-r',
    icon: '⭐',
    iconClass: 'srv-icon-1',
    title: 'Aplicação da Escala ADI-R',
    short: 'Escala ADI-R',
    description: 'Aplicação da Escala ADI-R (Autism Diagnostic Interview-Revised) com profissional certificada internacionalmente.',
    formOption: 'Aplicação da Escala ADI-R',
    home: true,
  },
  {
    slug: 'escala-labirinto',
    icon: '🧩',
    iconClass: 'srv-icon-5',
    title: 'Aplicação da Escala Labirinto',
    short: 'Escala Labirinto',
    description: 'Aplicação da Escala Labirinto para o Diagnóstico do Autismo, com profissional certificada.',
    formOption: 'Aplicação da Escala Labirinto',
    home: true,
  },
  {
    slug: 'avaliacao-concursos',
    icon: '📝',
    iconClass: 'srv-icon-2',
    title: 'Avaliação Psicológica para Concursos',
    short: 'Av. para Concursos',
    description: 'Laudo técnico para aprovação em etapas eliminatórias de concursos públicos e forças de segurança.',
    formOption: 'Avaliação Psicológica para Concursos',
  },
  {
    slug: 'reabilitacao-cognitiva',
    icon: '🔄',
    iconClass: 'srv-icon-3',
    title: 'Reabilitação Cognitiva',
    short: 'Reabilitação Cognitiva',
    description: 'Intervenção terapêutica para restaurar funções cognitivas e ampliar a independência no dia a dia.',
    formOption: 'Reabilitação Cognitiva',
  },
  {
    slug: 'avaliacao-cirurgias',
    icon: '⚕️',
    iconClass: 'srv-icon-4',
    title: 'Avaliação Psicológica para Cirurgias',
    short: 'Av. para Cirurgias',
    description: 'Avaliação exigida para procedimentos como cirurgia bariátrica, vasectomia, laqueadura e plásticas.',
    formOption: 'Avaliação Psicológica para Cirurgias',
  },
];

export const GALLERY = [
  { src: '/img/clinica/profissional-estante.webp', alt: 'Profissional com estante' },
  { src: '/img/clinica/sala-de-espera.webp', alt: 'Sala de espera com poltronas azuis' },
  { src: '/img/clinica/sala-atendimento-sofa.webp', alt: 'Sala de atendimento sofá bege' },
  { src: '/img/clinica/mesa-de-trabalho.webp', alt: 'Mesa de trabalho e estante' },
  { src: '/img/clinica/mesa-branca.webp', alt: 'Mesa branca com cadeira' },
  { src: '/img/clinica/poltrona-tapete.webp', alt: 'Poltrona com tapete chevron' },
  { src: '/img/clinica/poltrona-aqui-tem-amor.webp', alt: 'Poltrona Aqui tem Amor' },
  { src: '/img/clinica/detalhe-estante.webp', alt: 'Detalhe decorativo da estante' },
];
