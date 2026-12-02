/**
 * Configuração central do template de advocacia.
 * Edite este arquivo para adaptar textos, marca, registro OAB, imagens e áreas
 * para qualquer escritório ou atuação jurídica (cível, trabalhista, empresarial,
 * penal, tributária, digital, família, previdenciária, etc.).
 */
export const siteConfig = {
  professional: {
    initials: "HM",
    name: "Dra. Helena Martins",
    brandDescription: "Advocacia & Consultoria · OAB/UF 000.000",
    pageTitle: "Helena Martins | Advocacia & Consultoria Jurídica",
    metaDescription: "Atuação jurídica pautada pela ética, clareza e rigor técnico, com atendimento personalizado para diferentes áreas do Direito.",
    oab: "OAB/UF 000.000",
    address: "Rua das Acácias, 120 · Centro · Cidade/UF",
    hours: "Segunda a sexta, das 9h às 18h",
    email: "contato@helenamartins.adv.br",
    phone: "(00) 00000-0000",
    meetingLink: "mailto:contato@helenamartins.adv.br?subject=Agendamento%20de%20reuni%C3%A3o",
    mapLink: "https://maps.google.com/?q=Rua+das+Acacias+120",
  },
  labels: {
    cta: "Agendar uma conversa",
    compactCta: "Agendar",
    openMenu: "Abrir menu de navegação",
    closeMenu: "Fechar menu de navegação",
  },
  navigation: [
    { label: "Início", href: "#inicio" },
    { label: "Áreas de Atuação", href: "#areas" },
    { label: "O Escritório", href: "#sobre" },
    { label: "Atendimento", href: "#como-funciona" },
    { label: "Contato", href: "#contato" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { label: "TikTok", href: "https://tiktok.com/", icon: "tiktok" },
    { label: "WhatsApp", href: "https://wa.me/5500000000000", icon: "whatsapp", ariaLabel: "Chamar no WhatsApp" },
    { label: "Google", href: "https://maps.google.com/?q=Rua+das+Acacias+120", icon: "gbp", ariaLabel: "Abrir ficha da empresa no Google" },
  ],
  images: {
    hero: {
      src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1100&q=85",
      alt: "Retrato institucional ilustrativo de profissional da advocacia.",
    },
    about: {
      src: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85",
      alt: "Reunião jurídica em ambiente de escritório.",
    },
    location: {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
      alt: "Espaço físico de escritório profissional.",
    },
  },
  hero: {
    eyebrow: "Advocacia ética, técnica e acessível",
    title: "Rigor jurídico tratado com <em>clareza, escuta e respeito.</em>",
    description: "Assessoria e representação jurídica conduzidas com seriedade técnica e comunicação transparente, para que você compreenda cada etapa e tome decisões com segurança.",
    secondaryCta: "Conhecer áreas de atuação",
    note: "Atendimento presencial e por videoconferência, mediante agendamento.",
    imageTag: "Atendimento humanizado",
    imageCaption: "Orientação jurídica estratégica em linguagem clara e objetiva.",
    pillars: [
      {
        icon: "scales",
        title: "Técnica e responsabilidade",
        description: "Análise cuidadosa de cada caso sob a ótica da legislação e da jurisprudência atual.",
      },
      {
        icon: "shield",
        title: "Comunicação transparente",
        description: "Explicações diretas, sem termos desnecessariamente complexos, em todas as etapas.",
      },
      {
        icon: "building",
        title: "Presencial e digital",
        description: "Reuniões estruturadas no escritório ou por videoconferência com a mesma atenção.",
      },
    ],
  },
  areas: {
    eyebrow: "Áreas de atuação",
    title: "Atuação estruturada para diferentes demandas jurídicas.",
    intro: "Conheça os principais campos de atendimento.",
    footnote: "As informações apresentadas têm caráter exclusivamente informativo, em conformidade com o Código de Ética e Disciplina da OAB.",
    filters: [
      { id: "todas", label: "Todas as áreas" },
      { id: "pessoas", label: "Para Pessoas" },
      { id: "empresas", label: "Para Empresas" },
    ],
    items: [
      {
        title: "Direito Civil",
        description: "Elaboração e revisão de contratos, obrigações, posse, propriedade e responsabilidade civil.",
        icon: "scales",
        category: "pessoas",
        highlightLabel: "Atuação central",
        topics: ["Contratos", "Indenizações", "Obrigações"],
      },
      {
        title: "Direito Empresarial",
        description: "Consultoria preventiva, estruturação societária, governança e relações comerciais estratégicas.",
        icon: "building",
        category: "empresas",
        highlightLabel: "Consultivo & Contencioso",
        topics: ["Societário", "Contratos B2B", "Compliance"],
      },
      {
        title: "Direito do Trabalho",
        description: "Orientação em vínculos empregatícios, negociações, prevenção de passivos e defesas trabalhistas.",
        icon: "briefcase",
        category: "empresas",
        topics: ["Consultivo", "Acordos", "Defesas"],
      },
      {
        title: "Direito de Família e Sucessões",
        description: "Divórcios, guarda, alimentos, inventários e planejamento patrimonial com condução sensível.",
        icon: "family",
        category: "pessoas",
        topics: ["Inventários", "Acordos", "Planejamento"],
      },
      {
        title: "Direito Previdenciário",
        description: "Análise de tempo de contribuição, concessão, revisão de benefícios e atuação administrativa ou judicial.",
        icon: "shield",
        category: "pessoas",
        topics: ["Aposentadorias", "Benefícios", "Revisões"],
      },
      {
        title: "Direito do Consumidor",
        description: "Proteção contra práticas abusivas, falhas na prestação de serviços, cobranças indevidas e contratos.",
        icon: "document",
        category: "pessoas",
        topics: ["Relações de consumo", "Contratos", "Reparação"],
      },
    ],
  },
  about: {
    eyebrow: "Sobre o escritório",
    title: "Credibilidade construída no detalhe e no diálogo.",
    lead: "Acreditamos que excelência técnica e atendimento acolhedor caminham juntos.",
    description: "Com atuação pautada pela ética profissional, pelo sigilo e pelo estudo contínuo, o escritório oferece orientação jurídica individualizada para pessoas físicas e empresas. Cada demanda é analisada de forma criteriosa, buscando soluções consistentes e alinhadas aos interesses reais de quem confia em nosso trabalho.",
    educationLabel: "Formação e registro",
    education: "Inscrição regular na OAB · Formação jurídica contínua",
    valuesLabel: "Princípios de atuação",
    values: "Ética, sigilo, clareza e compromisso técnico",
  },
  process: {
    eyebrow: "Como funciona o atendimento",
    title: "Um fluxo claro do primeiro contato à reunião.",
    intro: "Organizamos o atendimento em três etapas objetivas para oferecer previsibilidade e agilidade desde o início.",
    steps: [
      {
        number: "01",
        title: "Solicitação de contato",
        description: "Você entra em contato pelo canal de sua preferência para apresentar brevemente sua necessidade.",
      },
      {
        number: "02",
        title: "Triagem e organização",
        description: "Realizamos o alinhamento inicial de disponibilidade e indicamos os documentos úteis para a conversa.",
      },
      {
        number: "03",
        title: "Reunião de orientação",
        description: "Conversa presencial ou online para analisar o cenário jurídico, esclarecer dúvidas e definir os próximos passos.",
      },
    ],
  },
  contact: {
    eyebrow: "Canais de contato",
    title: "Converse com o escritório e agende seu horário.",
    intro: "Utilize os canais institucionais abaixo para solicitar atendimento presencial ou por videoconferência.",
    addressLabel: "Endereço profissional",
    hoursLabel: "Horário de atendimento",
    emailLabel: "E-mail institucional",
    phoneLabel: "Telefone / WhatsApp",
    directTitle: "Pronto para agendar uma conversa?",
    directDescription: "Atendimento sob agendamento prévio para garantir dedicação exclusiva durante a sua reunião.",
    locationTitle: "Sede do escritório",
    locationCaption: "Ambiente reservado para reuniões presenciais",
  },
  footer: {
    description: "Atuação jurídica pautada pela ética, pelo rigor técnico e pela clareza na comunicação.",
    socialTitle: "Mídias sociais",
    registrationTitle: "Registro institucional",
    notice: "Conteúdo de caráter estritamente informativo. A divulgação observa os parâmetros do Provimento 205/2021 do Conselho Federal da OAB e não representa promessa de resultado.",
    copyright: "© {year} Dra. Helena Martins · Advocacia",
    privacy: "Política de Privacidade",
    backToTop: "Voltar ao topo",
    privacyEyebrow: "Privacidade e transparência",
    privacyTitle: "Política de Privacidade",
    privacyText: "Este site tem caráter institucional e não realiza coleta automatizada de dados pessoais sensíveis. As informações compartilhadas voluntariamente por e-mail ou telefone serão tratadas exclusivamente para retorno do contato solicitado, em estrita observância ao sigilo profissional da advocacia e à Lei Geral de Proteção de Dados (LGPD).",
    privacyContact: "Canal para assuntos de privacidade",
  },
};

export const areaIcons = {
  scales: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v17M7 21h10M5 7h14M7 7l-3.5 6.5h7L7 7Zm10 0-3.5 6.5h7L17 7Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l8 3.2V11c0 4.8-3.4 8.6-8 10-4.6-1.4-8-5.2-8-10V6.2L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  family: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.5"/><circle cx="16.5" cy="9.5" r="2.2" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 19.5v-1.8A5.2 5.2 0 0 1 8.7 12.5h.6a5.2 5.2 0 0 1 5.2 5.2v1.8M15.5 14a4.2 4.2 0 0 1 5 4.1v1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 21V7l8-4 8 4v14M2 21h20M9 10h1.5M13.5 10H15M9 14h1.5M13.5 14H15M10.5 21v-4h3v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  document: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 3v5h4M9 13h6M9 17h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  gavel: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 5 5 5-2 2-5-5 2-2ZM9 10l5 5-2 2-5-5 2-2ZM11.5 12.5 5 19M3 21h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  landmark: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 20h20M12 3 3 7.5V10h18V7.5L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
};

export const socialIcons = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.6-1.5h1.5V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2H9v3h2.5v8h3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4v10.2a3.8 3.8 0 1 1-3-3.7V7.4a6.8 6.8 0 1 0 6 6.8V8.6a6.4 6.4 0 0 0 3.5 1.1V6.8A4.2 4.2 0 0 1 16.8 4H14Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-3.3A8.5 8.5 0 1 1 20 11.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c.5.9 1.2 1.6 2.1 2.1l.5-.4c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.4-2.5-.1a7.4 7.4 0 0 1-3.8-3.8c-.5-1.1-.4-2-.1-2.5Z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gbp: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 9.5 5 4.5h14l1.5 5a2.5 2.5 0 0 1-4.8.7 2.5 2.5 0 0 1-4.4 0 2.5 2.5 0 0 1-4.4 0 2.5 2.5 0 0 1-3.4-.7ZM5 12v7.5h14V12M9.5 19.5v-4.5h5v4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
