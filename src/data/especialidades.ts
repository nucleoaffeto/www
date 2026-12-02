// Conteúdo das páginas /especialidade/[slug] (copiado de nucleoaffeto.com.br/js/especialidades.js)
export interface Especialidade {
  icon: string;
  bgImage: string;
  title: string;
  subtitle: string;
  intro: string;
  topicsTitle: string;
  topics: { icon: string; title: string; text: string }[];
  whoTitle: string;
  who: string[];
}

export const ESPECIALIDADES: Record<string, Especialidade> = {
  "avaliacao-neuropsicologica": {
    "icon": "🧠",
    "bgImage": "/img/bgs/bg_neuro.jpg",
    "title": "Avaliação Neuropsicológica Clínica",
    "subtitle": "Mapeamento cognitivo completo e testes neurológicos padrão-ouro para um diagnóstico preciso e intervenção eficaz.",
    "intro": "A Avaliação Neuropsicológica é um processo investigativo avançado que analisa a fundo o funcionamento do cérebro, do comportamento e da cognição. Através de testes validados cientificamente pelo SATEPSI, nossa clínica especializada mapeia detalhadamente funções essenciais como memória, foco, atenção, linguagem e raciocínio lógico.",
    "topicsTitle": "Etapas da Avaliação",
    "topics": [
      {
        "icon": "📝",
        "title": "Anamnese Detalhada",
        "text": "Entrevista clínica aprofundada para levantamento do histórico de vida, escolar e sintomas principais."
      },
      {
        "icon": "🧩",
        "title": "Bateria de Testes (SATEPSI)",
        "text": "Aplicação de instrumentos neuropsicológicos de alta precisão para avaliar o desempenho cognitivo."
      },
      {
        "icon": "📄",
        "title": "Laudo e Devolutiva",
        "text": "Entrega de um laudo psicológico completo, com diagnóstico assertivo e encaminhamentos terapêuticos direcionados."
      }
    ],
    "whoTitle": "Quando buscar esta avaliação?",
    "who": [
      "Queixas frequentes de perda de memória ou esquecimentos",
      "Suspeitas de TDAH, Autismo (TEA) ou Dislexia",
      "Investigação de declínio cognitivo e síndromes demenciais (Alzheimer)",
      "Dificuldades severas de aprendizagem ou baixo rendimento escolar"
    ]
  },
  "tdah-autismo": {
    "icon": "🧩",
    "bgImage": "/img/bgs/bg_tdah.jpg",
    "title": "Diagnóstico de Autismo (TEA) e TDAH",
    "subtitle": "Investigação clínica especializada em transtornos do neurodesenvolvimento infantil e adulto.",
    "intro": "O diagnóstico precoce e preciso de transtornos como o Transtorno do Espectro Autista (TEA), TDAH (Transtorno de Déficit de Atenção e Hiperatividade) e TOD transforma vidas. Utilizamos protocolos baseados nas mais recentes evidências científicas para oferecer respostas claras, permitindo uma intervenção terapêutica assertiva e ganho real em qualidade de vida.",
    "topicsTitle": "Nossa Metodologia de Rastreio",
    "topics": [
      {
        "icon": "📊",
        "title": "Análise de Marcos do Desenvolvimento",
        "text": "Avaliação clínica da comunicação, interação social e reciprocidade emocional."
      },
      {
        "icon": "🎯",
        "title": "Avaliação de Funções Executivas",
        "text": "Investigação minuciosa de impulsividade, desatenção crônica e regulação motora."
      },
      {
        "icon": "🤝",
        "title": "Coleta Multicontextual",
        "text": "Entrevistas dirigidas com o paciente, familiares e integração com a escola (quando infantil)."
      }
    ],
    "whoTitle": "Perfil de Avaliação",
    "who": [
      "Crianças com atrasos significativos na fala ou na socialização",
      "Desafios constantes com agitação, foco e hiperatividade motora",
      "Adultos buscando diagnóstico tardio e compreensão de seus traços (TEA/TDAH)",
      "Comportamentos repetitivos, inflexibilidade ou crises de regulação emocional"
    ]
  },
  "psicoterapia": {
    "icon": "💬",
    "bgImage": "/img/bgs/bg_psico.jpg",
    "title": "Psicoterapia (TCC) e Terapia de Casal",
    "subtitle": "Abordagem clínica focada em resultados: tratamento para ansiedade, depressão e conflitos emocionais.",
    "intro": "Nossos atendimentos de Psicoterapia baseiam-se predominantemente na Terapia Cognitivo-Comportamental (TCC), a abordagem psicológica com maior evidência de eficácia clínica da atualidade. Proporcionamos um espaço seguro e acolhedor, focado em ajudar o paciente a identificar e reestruturar padrões de pensamentos disfuncionais, tratando as raízes do sofrimento psíquico.",
    "topicsTitle": "Nossos Focos Clínicos",
    "topics": [
      {
        "icon": "🧸",
        "title": "Psicoterapia Infantil e Ludoterapia",
        "text": "Regulação emocional infantil através da brincadeira, tratando medos, fobias e timidez excessiva."
      },
      {
        "icon": "🧑",
        "title": "Terapia para Adultos e Casais",
        "text": "Tratamento direto para quadros de ansiedade crônica, síndrome do pânico, burnout e depressão."
      },
      {
        "icon": "👨‍👩‍👧",
        "title": "Treinamento e Orientação Parental",
        "text": "Consultoria para pais desenvolverem estratégias eficazes de manejo comportamental e educação positiva."
      }
    ],
    "whoTitle": "Indicações Terapêuticas",
    "who": [
      "Tratamento de transtornos de ansiedade, pânico e depressão",
      "Gerenciamento de estresse, burnout e conflitos no trabalho",
      "Problemas de relacionamento e comunicação entre casais",
      "Dificuldades de regulação emocional e crises de raiva em crianças"
    ]
  },
  "avaliacao-psicologica": {
    "icon": "📋",
    "bgImage": "/img/bgs/bg_avpsico.jpg",
    "title": "Avaliação Psicológica e Vocacional",
    "subtitle": "Laudos psicológicos detalhados para autoconhecimento, transição de carreira e seleção de perfil.",
    "intro": "A Avaliação Psicológica é um processo científico rigoroso para investigar características de personalidade, aptidões cognitivas e inclinações profissionais. Através de testes padronizados, elaboramos um perfil psicológico fidedigno, sendo uma ferramenta inestimável tanto para o desenvolvimento pessoal quanto para tomadas de decisão cruciais no ambiente corporativo.",
    "topicsTitle": "Principais Modalidades",
    "topics": [
      {
        "icon": "🧭",
        "title": "Orientação Vocacional e Profissional",
        "text": "Testes de aptidão e interesse para auxiliar adolescentes no Enem/Vestibular e adultos em transição."
      },
      {
        "icon": "💼",
        "title": "Avaliação Psicossocial e Psicoprofissional",
        "text": "Mapeamento de competências para processos seletivos e avaliação de saúde mental no trabalho."
      }
    ],
    "whoTitle": "Ideal Para",
    "who": [
      "Estudantes do ensino médio indecisos sobre qual curso universitário escolher",
      "Profissionais insatisfeitos buscando redirecionamento seguro de carreira",
      "Empresas que necessitam de avaliações precisas em recrutamentos executivos (Assessment)",
      "Necessidade de atestados psicológicos admissionais específicos"
    ]
  },
  "adi-r": {
    "icon": "⭐",
    "bgImage": "/img/bgs/bg_adir.jpg",
    "title": "Escala ADI-R (Diagnóstico TEA)",
    "subtitle": "A entrevista padrão-ouro mundial para diagnóstico conclusivo do Transtorno do Espectro Autista.",
    "intro": "A escala ADI-R (Autism Diagnostic Interview-Revised) é reconhecida internacionalmente como a ferramenta \"padrão-ouro\" para o diagnóstico clínico do Transtorno do Espectro Autista (TEA). Conduzida exclusivamente por profissionais certificados, esta extensa e detalhada entrevista semiestruturada com os cuidadores permite identificar com altíssima precisão a presença ou ausência de traços autísticos.",
    "topicsTitle": "Domínios Avaliados",
    "topics": [
      {
        "icon": "🗣️",
        "title": "Déficits na Comunicação",
        "text": "Avaliação qualitativa da linguagem verbal, não verbal e atrasos na fala."
      },
      {
        "icon": "👥",
        "title": "Desenvolvimento Social Recíproco",
        "text": "Análise rigorosa das respostas sociais, reciprocidade emocional e interesse por pares."
      },
      {
        "icon": "🔄",
        "title": "Padrões e Estereotipias",
        "text": "Identificação clínica de comportamentos repetitivos, interesses hiperfocados e inflexibilidade de rotina."
      }
    ],
    "whoTitle": "Público Alvo",
    "who": [
      "Crianças a partir de 2 anos (idade mental) com fortes sinais de alerta para o TEA",
      "Integração obrigatória em processos de Avaliação Neuropsicológica para autismo",
      "Adultos e adolescentes buscando a confirmação (diagnóstico tardio) de autismo"
    ]
  },
  "escala-labirinto": {
    "icon": "🧩",
    "bgImage": "/img/bgs/bg_labirinto.jpg",
    "title": "Escala Labirinto para Autismo",
    "subtitle": "Avaliação clínica direta focada no diagnóstico e rastreio do autismo em crianças brasileiras.",
    "intro": "A Escala Labirinto é um instrumento pioneiro e validado especificamente para a população brasileira, focado no rastreio e diagnóstico clínico do Transtorno do Espectro Autista (TEA) em crianças. Aplicada por profissionais com certificação técnica, a ferramenta baseia-se na observação estruturada do comportamento da criança durante atividades direcionadas.",
    "topicsTitle": "Estrutura da Avaliação",
    "topics": [
      {
        "icon": "🧸",
        "title": "Intervenção e Observação Lúdica",
        "text": "O neuropsicólogo engaja a criança com brinquedos selecionados para avaliar suas reações e flexibilidade."
      },
      {
        "icon": "📊",
        "title": "Mapeamento de Sinais de Risco",
        "text": "Pontuação quantitativa de características do espectro autista durante a interação direta na sala clínica."
      }
    ],
    "whoTitle": "Quando é recomendada",
    "who": [
      "Crianças na primeira infância (até 7 anos) que apresentam sinais sugestivos de TEA",
      "Quando o pediatra ou a escola solicita uma investigação padronizada de comportamentos atípicos",
      "Necessidade de complementar laudos com instrumentos adaptados à cultura brasileira"
    ]
  },
  "avaliacao-concursos": {
    "icon": "📝",
    "bgImage": "/img/bgs/bg_concursos.jpg",
    "title": "Exame Psicológico para Concursos",
    "subtitle": "Laudo psicotécnico especializado para aprovação em polícias, guardas e carreiras de segurança.",
    "intro": "Muitos concursos públicos, especialmente nas carreiras policiais e de segurança (Polícia Federal, Civil, Militar, Guardas Municipais e Vigilantes), exigem aprovação rigorosa no Exame Psicotécnico. Nossa clínica realiza a avaliação psicológica oficial com testes homologados, atestando a aptidão mental e emocional do candidato para as atribuições do cargo e o manuseio de armas de fogo.",
    "topicsTitle": "Etapas do Exame",
    "topics": [
      {
        "icon": "🎯",
        "title": "Análise Direta do Edital (Perfil Profissiográfico)",
        "text": "Seleção da bateria de testes exigida especificamente pelo órgão avaliador."
      },
      {
        "icon": "🧠",
        "title": "Bateria Psicotécnica",
        "text": "Aplicação de testes de personalidade, controle de agressividade, resistência à frustração e raciocínio."
      },
      {
        "icon": "📑",
        "title": "Emissão do Laudo Oficial",
        "text": "Elaboração do atestado de aptidão psicológica nos padrões exigidos pela banca examinadora e Polícia Federal."
      }
    ],
    "whoTitle": "Público Alvo",
    "who": [
      "Candidatos aprovados nas etapas objetivas e físicas de concursos policiais e de segurança",
      "Profissionais de segurança privada e vigilância corporativa",
      "Cidadãos que precisam emitir laudo para obtenção de Posse ou Porte de Arma de Fogo"
    ]
  },
  "reabilitacao-cognitiva": {
    "icon": "🔄",
    "bgImage": "/img/bgs/bg_reab.jpg",
    "title": "Reabilitação Cognitiva",
    "subtitle": "Treinamento neurológico focado em restaurar a memória, foco e independência funcional.",
    "intro": "A Reabilitação Cognitiva é um programa de treinamento terapêutico focado em estimular a neuroplasticidade do cérebro. É desenhada para recuperar ou compensar perdas de memória, dificuldades de foco, planejamento e linguagem resultantes de envelhecimento, AVCs, lesões neurológicas ou distúrbios severos do neurodesenvolvimento como o TDAH.",
    "topicsTitle": "Pilares da Reabilitação",
    "topics": [
      {
        "icon": "📈",
        "title": "Treinamento Cognitivo Intensivo",
        "text": "Exercícios científicos graduais direcionados à recuperação de redes neurais e funções específicas."
      },
      {
        "icon": "🛠️",
        "title": "Desenvolvimento de Estratégias Compensatórias",
        "text": "Criação de \"atalhos cognitivos\" e uso de ferramentas de suporte para garantir a autonomia do paciente."
      },
      {
        "icon": "🧠",
        "title": "Orientação Familiar e Adaptação Ambiental",
        "text": "Ajustes na casa e na rotina do paciente para facilitar o convívio e reduzir o risco de acidentes."
      }
    ],
    "whoTitle": "Indicações de Tratamento",
    "who": [
      "Idosos diagnosticados com Declínio Cognitivo Leve ou na fase inicial da Doença de Alzheimer",
      "Pacientes neurológicos em recuperação de Traumatismo Cranioencefálico (TCE) ou AVC",
      "Crianças e adultos com TDAH severo que necessitam treinar foco e controle inibitório"
    ]
  },
  "avaliacao-cirurgias": {
    "icon": "⚕️",
    "bgImage": "/img/bgs/bg_cirurgia.jpg",
    "title": "Laudo Psicológico para Cirurgias",
    "subtitle": "Avaliação clínica exigida para Cirurgia Bariátrica, Vasectomia, Laqueadura e plásticas complexas.",
    "intro": "Resoluções do Conselho Federal de Medicina (CFM) exigem que procedimentos cirúrgicos transformadores sejam precedidos por um rigoroso Laudo Psicológico. O objetivo é atestar a saúde mental, o nível de compreensão dos riscos e a estabilidade emocional do paciente para enfrentar o pré e o pós-operatório (período crítico para o sucesso do procedimento).",
    "topicsTitle": "O Que Investigamos",
    "topics": [
      {
        "icon": "⚖️",
        "title": "Estabilidade Psiquiátrica",
        "text": "Rastreio de transtornos ativos, como depressão severa, ansiedade ou compulsões (ex: alimentar ou compras)."
      },
      {
        "icon": "🧠",
        "title": "Alinhamento de Expectativas",
        "text": "Verificação da maturidade do paciente frente aos resultados reais da cirurgia e as exigências do novo estilo de vida."
      },
      {
        "icon": "📄",
        "title": "Liberação Rápida do Laudo",
        "text": "Entrevistas e aplicação de testes focados para agilizar a emissão do atestado de aptidão cirúrgica."
      }
    ],
    "whoTitle": "Procedimentos Contemplados",
    "who": [
      "Pré-operatório de Cirurgia Bariátrica e metabólica (avaliação de compulsão alimentar)",
      "Planejamento Familiar: Vasectomia e Laqueadura (avaliação de tomada de decisão consciente)",
      "Cirurgias Plásticas extensas e cirurgias de redesignação sexual"
    ]
  }
};
