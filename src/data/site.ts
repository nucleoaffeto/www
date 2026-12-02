export const SITE = {
  name: 'Núcleo Affeto',
  url: 'https://nucleoaffeto.com',
  gtmId: 'GTM-W48K26HP',
  ogImage: '/img/logos/logo-nucleo-affeto-horizontal-300x101.png',
  whatsapp: 'https://wa.me/5512988441266',
  phone: '(12) 98844-1266',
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
  { href: '/sobre', label: 'A Clínica' },
  { href: '/servicos', label: 'Especialidades' },
  { href: '/contato', label: 'Contato' },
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
  { src: '/img/imagenda da clinica/114b092f-488e-4656-8063-e9cd52a8d542.jpeg', alt: 'Profissional com estante' },
  { src: '/img/imagenda da clinica/450b43d4-c307-4c52-a801-f410c68db3e4.jpeg', alt: 'Sala de espera com poltronas azuis' },
  { src: '/img/imagenda da clinica/4a2dce2c-e0a2-4006-9d58-fe4a0fb883c9.jpeg', alt: 'Sala de atendimento sofá bege' },
  { src: '/img/imagenda da clinica/75e0ba05-e60f-459c-bac5-d4d527f4c684.jpeg', alt: 'Mesa de trabalho e estante' },
  { src: '/img/imagenda da clinica/5345ca78-e64d-405c-9162-9722e561c3fc.jpeg', alt: 'Mesa branca com cadeira' },
  { src: '/img/imagenda da clinica/8bef677d-1f1e-4313-9093-4a31f17efd6c.jpeg', alt: 'Poltrona com tapete chevron' },
  { src: '/img/imagenda da clinica/b520aff5-e9eb-4b27-af7b-96050cb5990c.jpeg', alt: 'Poltrona Aqui tem Amor' },
  { src: '/img/imagenda da clinica/thumb-sobre.jpeg', alt: 'Detalhe decorativo da estante' },
];
