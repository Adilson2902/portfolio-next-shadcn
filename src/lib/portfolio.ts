// Contacts and domain corroborated by Documents/Adilson2902/README.md.
export const profile = {
  name: "Adilson Adriano",
  email: "nunojraa3@gmail.com",
  phone: "+55 (81) 98264-4557",
  whatsapp: "https://wa.me/5581982644557",
  linkedin: "https://www.linkedin.com/in/adilson-adriano-062018197",
  github: "https://github.com/Adilson2902",
  githubRepo: "https://github.com/Adilson2902/portfolio-next-shadcn",
  site: "https://adilson.toolspace.com.br",
};

export type ProjectStatus = "live" | "paused";

export type ProjectPreviewType =
  | "hub"
  | "design-system"
  | "realtime"
  | "dashboard"
  | "marketplace"
  | "booking"
  | "event";

export type ProjectAudience = "product" | "business";

export interface Project {
  slug: string;
  name: string;
  category: string;
  number: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  challenge: string;
  delivery: string;
  features: string[];
  architectureHighlights: string[];
  stack: string[];
  url: string;
  status: ProjectStatus;
  previewType: ProjectPreviewType;
  audience: ProjectAudience;
  accent: string;
  nicheLabel: string;
  commercialPitch: string;
  relatedServiceSlugs: string[];
  relatedArticleSlugs: string[];
}

// Describe scope, never substitute objectives for measured commercial results.
export const projects: Project[] = [
  {
    slug: "toolspace",
    name: "Toolspace",
    category: "Produto próprio",
    number: "01",
    description:
      "Plataforma com mais de 400 ferramentas online gratuitas, organizadas por temas, com hubs dedicados e aplicativo Android.",
    seoTitle:
      "Toolspace — Plataforma com +400 Ferramentas Online & App Android | Estudo de Caso",
    metaDescription:
      "Conheça a arquitetura do Toolspace: ecossistema com mais de 400 ferramentas gratuitas em Next.js, TypeScript, Supabase, hubs temáticos de SEO e app Expo.",
    keywords: [
      "Toolspace",
      "plataforma de ferramentas online",
      "calculadoras online Next.js",
      "micro-saas ferramentas gratuitas",
      "hub de ferramentas SEO",
    ],
    challenge:
      "Organizar ferramentas de diferentes áreas e facilitar o acesso à utilidade certa.",
    delivery:
      "Catálogo por temas, hubs de ENEM, Medicina e Residência, interfaces de ferramentas e app Expo conectado à plataforma.",
    features: [
      "Mais de 400 ferramentas e calculadoras organizadas por categorias e busca rápida",
      "Subdomínios temáticos independentes para ENEM, Medicina e Residência Médica",
      "Páginas indexáveis com SEO programático para captar buscas específicas no Google",
      "Aplicativo mobile em Expo conectado à mesma base de dados da plataforma web",
    ],
    architectureHighlights: [
      "Next.js com rotas estáticas e dinâmicas otimizadas para carregamento veloz no celular",
      "TypeScript estrito e testes automatizados para manter centenas de utilitários estáveis",
      "Supabase como camada de dados e persistência para recursos integrados",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Expo"],
    url: "https://www.toolspace.com.br",
    status: "live",
    previewType: "hub",
    audience: "product",
    accent: "#8b5cf6",
    nicheLabel: "Ecossistema SaaS & Utilitários",
    commercialPitch:
      "Quer lançar um portal de ferramentas online, calculadoras ou micro-SaaS por assinatura? Estruturo do catálogo ao painel e app.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "aplicativos-mobile-react-native",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "aura-ui",
    name: "Aura UI",
    category: "Design system",
    number: "02",
    description:
      "Design system próprio em monorepo, com pacotes npm publicados e documentação pública.",
    seoTitle:
      "Aura UI — Design System 3D em Monorepo & Pacotes npm | Estudo de Caso",
    metaDescription:
      "Arquitetura do Aura UI: biblioteca própria de componentes React, Tailwind CSS, efeitos 3D e tokens publicados no npm com documentação pública.",
    keywords: [
      "Aura UI",
      "design system React",
      "componentes 3D Tailwind",
      "monorepo pnpm npm",
      "biblioteca de componentes UI",
    ],
    challenge:
      "Padronizar componentes, efeitos e temas entre os projetos sem abrir mão da identidade visual de cada um.",
    delivery:
      "Pacotes aura-ui-* versionados, tema claro/escuro por hub e documentação interativa.",
    features: [
      "Pacotes separados para core, tokens Tailwind, componentes e efeitos 3D/motion",
      "Efeitos de profundidade (Card3D, LayeredCard, Spotlight, BorderBeam) reutilizáveis",
      "Suporte a múltiplos temas visuais mantendo consistência de acessibilidade",
      "Documentação interativa pública publicada em subdomínio próprio",
    ],
    architectureHighlights: [
      "Monorepo gerenciado com pnpm workspaces e versionamento modular",
      "Build de biblioteca otimizado para tree-shaking em projetos Next.js e Vite",
      "Tokens CSS alinhados ao Tailwind CSS v4 para rápida adoção entre produtos",
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "pnpm"],
    url: "https://aura.toolspace.com.br",
    status: "live",
    previewType: "design-system",
    audience: "product",
    accent: "#a855f7",
    nicheLabel: "Design System & Efeitos 3D",
    commercialPitch:
      "Ideal para empresas e produtos digitais que buscam identidade visual própria, biblioteca de componentes e interações 3D consistentes.",
    relatedServiceSlugs: [
      "sites-3d-interativos-threejs",
      "criacao-de-sites-profissionais",
    ],
    relatedArticleSlugs: [
      "interfaces-3d-nextjs-rapidas-no-celular",
      "portfolio-e-sites-3d-threejs-nextjs-boas-praticas",
    ],
  },
  {
    slug: "sintonia",
    name: "Sintonia",
    category: "Aplicação web",
    number: "03",
    description:
      "Aplicativo de compatibilidade amorosa com matching, chat em tempo real e recursos locais de privacidade.",
    seoTitle:
      "Sintonia — App de Matching & Chat em Tempo Real com Socket.io | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Sintonia: aplicação web em tempo real com Vite, React, TypeScript, Express e Socket.io, unindo matching e privacidade local.",
    keywords: [
      "Sintonia app",
      "chat em tempo real Socket.io",
      "aplicação web tempo real React",
      "sistema de matching Express",
    ],
    challenge:
      "Criar uma experiência de conexão que funcione em tempo real e respeite a privacidade dos usuários.",
    delivery:
      "Matching por afinidade, chat via WebSocket, quizzes e ferramentas privadas salvas apenas no dispositivo.",
    features: [
      "Fluxo de matching por afinidade com feedback instantâneo na interface",
      "Mensagens em tempo real com salas WebSocket sobre Express e Socket.io",
      "Quizzes interativos e ferramentas privadas mantidas localmente no navegador",
      "Interface responsiva desenhada para uso contínuo em dispositivos móveis",
    ],
    architectureHighlights: [
      "Front-end em Vite + React + TypeScript com atualização instantânea de estado",
      "Servidor Express integrado a Socket.io para comunicação bidirecional de baixa latência",
      "Separação entre eventos em tempo real e dados sensíveis armazenados no dispositivo",
    ],
    stack: ["Vite", "React", "TypeScript", "Express", "Socket.io"],
    url: "https://sintonia.toolspace.com.br",
    status: "live",
    previewType: "realtime",
    audience: "product",
    accent: "#ec4899",
    nicheLabel: "App Social em Tempo Real",
    commercialPitch:
      "Arquitetura sob medida para plataformas interativas com chat ao vivo, quizzes, notificações instantâneas e recursos no navegador.",
    relatedServiceSlugs: [
      "sistemas-web-agendamentos-catalogos",
      "automacoes-assistentes-ia",
    ],
    relatedArticleSlugs: [
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
      "site-profissional-que-gera-clientes-whatsapp",
    ],
  },
  {
    slug: "auto-escola-manager",
    name: "Auto Escola Manager",
    category: "Aplicação em desenvolvimento",
    number: "04",
    description:
      "Interface de gestão para alunos, instrutores, veículos e aulas práticas de uma autoescola.",
    seoTitle:
      "Auto Escola Manager — Sistema de Gestão e Agenda para Autoescolas | Estudo de Caso",
    metaDescription:
      "Sistema web de gestão para autoescolas e escolas técnicas: controle de alunos, instrutores, frota de veículos e agenda de aulas práticas.",
    keywords: [
      "sistema para autoescola",
      "gestão de alunos e aulas práticas",
      "dashboard administrativo React",
      "agenda para escola técnica",
    ],
    challenge:
      "Dar uma visão clara da agenda e das rotinas administrativas em uma mesma interface.",
    delivery:
      "Dashboard, telas de cadastro e fluxos de agendamento. A demonstração inclui dados de exemplo.",
    features: [
      "Painel gerencial com visão consolidada de alunos, instrutores e frota",
      "Fluxos estruturados para agendamento de aulas práticas sem conflitos",
      "Cadastros organizados com filtros rápidos por status e categoria",
      "Base visual modular pronta para conectar a APIs e autenticação real",
    ],
    architectureHighlights: [
      "Interface componentizada em React, TypeScript e Tailwind CSS",
      "Separação clara entre visão de agenda diária e módulos administrativos",
      "Modelo pronto para receber backend em Supabase ou Node.js/NestJS",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    url: "https://auto-escola-manager-uub5.vercel.app",
    status: "paused",
    previewType: "dashboard",
    audience: "business",
    accent: "#06b6d4",
    nicheLabel: "Gestão p/ Autoescolas & Cursos",
    commercialPitch:
      "Modelo pronto para adaptar à sua autoescola ou escola técnica com controle de alunos, instrutores, frota e agenda de aulas.",
    relatedServiceSlugs: [
      "sistemas-web-agendamentos-catalogos",
      "modelos-prontos-personalizaveis",
    ],
    relatedArticleSlugs: [
      "quanto-custa-criar-site-profissional-2026",
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
    ],
  },
  {
    slug: "veiculos-maceio",
    name: "Veículos Maceió",
    category: "Projeto web e mobile",
    number: "05",
    description:
      "Hub automotivo voltado a anúncios de veículos e serviços em Maceió e Alagoas.",
    seoTitle:
      "Veículos Maceió — Portal Automotivo Web & App Mobile | Estudo de Caso",
    metaDescription:
      "Arquitetura de catálogo automotivo em Next.js, React Native e Supabase: filtros de estoque, páginas locais de SEO e painel para lojas de veículos.",
    keywords: [
      "site para loja de veículos",
      "catálogo automotivo Next.js",
      "portal de anúncios de carros",
      "sistema web e mobile Supabase",
    ],
    challenge:
      "Aproximar a busca por veículos do contato com empresas e vendedores locais.",
    delivery:
      "Catálogo, filtros, páginas locais e painel para empresas, com estrutura de aplicativo mobile.",
    features: [
      "Catálogo filtrável por marca, modelo, ano, faixa de preço e cidade",
      "Páginas dedicadas pensadas para buscas automotivas locais no Google",
      "Painel para empresas cadastrarem estoque e receberem contatos diretos",
      "Estrutura mobile em React Native compartilhando dados via Supabase",
    ],
    architectureHighlights: [
      "Next.js focado em SEO local para páginas de listagem e detalhes de veículos",
      "Supabase para armazenamento de anúncios, imagens e autenticação de lojistas",
      "Camada mobile em React Native alinhada aos mesmos contratos de dados",
    ],
    stack: ["Next.js", "React Native", "Supabase"],
    url: "https://www.veiculosmaceio.com.br",
    status: "paused",
    previewType: "marketplace",
    audience: "business",
    accent: "#10b981",
    nicheLabel: "Portal & Catálogo Automotivo",
    commercialPitch:
      "Base adaptável para revendas, multimarcas ou portais regionais exibirem estoque filtrável e receberem contatos direto no WhatsApp.",
    relatedServiceSlugs: [
      "modelos-prontos-personalizaveis",
      "sistemas-web-agendamentos-catalogos",
      "aplicativos-mobile-react-native",
    ],
    relatedArticleSlugs: [
      "site-profissional-que-gera-clientes-whatsapp",
      "nextjs-vs-wordpress-site-para-empresa-seo",
    ],
  },
  {
    slug: "estetico-masso",
    name: "Estetico Masso",
    category: "Projeto de serviços",
    number: "06",
    description:
      "Experiência digital para apresentar serviços de estética e massagem e organizar agendamentos.",
    seoTitle:
      "Estetico Masso — Site, Catálogo de Serviços & Agenda para Clínicas | Estudo de Caso",
    metaDescription:
      "Projeto web e mobile para clínicas de estética e massoterapia: vitrine de tratamentos, fluxo de agendamento online e área administrativa.",
    keywords: [
      "site para clínica de estética",
      "agendamento online massoterapia",
      "site e app para estúdio",
      "Next.js React Native clínicas",
    ],
    challenge:
      "Conectar a apresentação dos tratamentos à jornada de quem quer agendar um atendimento.",
    delivery:
      "Site, catálogo de serviços, fluxo de agendamento e interfaces administrativas e mobile.",
    features: [
      "Vitrine detalhada de procedimentos, benefícios e orientações ao cliente",
      "Fluxo de seleção de serviço e solicitação de horário otimizado no celular",
      "Interface administrativa para organização de atendimentos e disponibilidade",
      "Base mobile em React Native para acompanhamento da operação",
    ],
    architectureHighlights: [
      "Front-end em Next.js e TypeScript com hierarquia clara para SEO local",
      "Jornada mobile-first ligando descoberta do tratamento ao agendamento",
      "Estrutura reutilizável para clínicas de saúde, estética e bem-estar",
    ],
    stack: ["Next.js", "React Native", "TypeScript"],
    url: "https://www.esteticomasso.com.br",
    status: "paused",
    previewType: "booking",
    audience: "business",
    accent: "#f472b6",
    nicheLabel: "Site & Agenda p/ Clínicas",
    commercialPitch:
      "Vitrine digital para clínicas de estética, massoterapia ou estúdios apresentarem procedimentos e organizarem reservas online.",
    relatedServiceSlugs: [
      "modelos-prontos-personalizaveis",
      "sistemas-web-agendamentos-catalogos",
      "criacao-de-sites-profissionais",
    ],
    relatedArticleSlugs: [
      "site-profissional-que-gera-clientes-whatsapp",
      "quanto-custa-criar-site-profissional-2026",
    ],
  },
  {
    slug: "sites-para-casamento",
    name: "Sites para Casamento",
    category: "Projeto web e mobile",
    number: "07",
    description:
      "Projeto digital para casais, com apresentação do casamento e organização de presentes.",
    seoTitle:
      "Sites para Casamento — Plataforma de Eventos, RSVP & Listas | Estudo de Caso",
    metaDescription:
      "Plataforma web e mobile para casamentos e eventos em Next.js, Expo e NestJS: páginas comemorativas, confirmação de presença e API de listas de presentes.",
    keywords: [
      "site para casamento personalizado",
      "lista de presentes online NestJS",
      "plataforma de eventos Next.js Expo",
      "sistema RSVP casamento",
    ],
    challenge:
      "Reunir informações do evento e a experiência de convidados em um fluxo acessível.",
    delivery: "Interfaces web e mobile e API para listas de presentes.",
    features: [
      "Páginas personalizadas com história do casal, localização e cronograma",
      "Fluxo simples para confirmação de presença (RSVP) pelo celular",
      "Gestão e visualização de listas de presentes conectadas à API",
      "Aplicativo em Expo complementar à experiência web dos convidados e casais",
    ],
    architectureHighlights: [
      "Front-end em Next.js focado em compartilhamento rápido por link e WhatsApp",
      "API estruturada em NestJS para gerenciamento de listas, itens e reservas",
      "Aplicativo complementar em Expo reutilizando regras de negócio",
    ],
    stack: ["Next.js", "Expo", "NestJS"],
    url: "https://www.sitesparacasamento.com.br",
    status: "paused",
    previewType: "event",
    audience: "business",
    accent: "#f59e0b",
    nicheLabel: "Plataforma p/ Eventos & Listas",
    commercialPitch:
      "Experiência personalizável para assessorias e empreendedores oferecerem páginas de eventos com listas de presentes e confirmação.",
    relatedServiceSlugs: [
      "modelos-prontos-personalizaveis",
      "aplicativos-mobile-react-native",
    ],
    relatedArticleSlugs: [
      "quanto-custa-criar-site-profissional-2026",
      "site-profissional-que-gera-clientes-whatsapp",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export interface LiveSite {
  name: string;
  url: string;
  description: string;
}

// Products verified live at build time — keep in sync with real deployments.
export const liveSites: LiveSite[] = [
  {
    name: "Toolspace",
    url: "https://www.toolspace.com.br",
    description:
      "Hub central com mais de 400 ferramentas gratuitas, organizadas por temas.",
  },
  {
    name: "ENEM",
    url: "https://enem.toolspace.com.br",
    description:
      "Hub de estudos para o ENEM com calculadoras, exercícios e simulados.",
  },
  {
    name: "Medicina",
    url: "https://medicina.toolspace.com.br",
    description:
      "Hub de Medicina com MedSynapse: flashcards, simulados e MedBot com IA.",
  },
  {
    name: "Residência",
    url: "https://residencia.toolspace.com.br",
    description:
      "Hub de Residência Médica com ferramentas e materiais de estudo.",
  },
  {
    name: "Sintonia",
    url: "https://sintonia.toolspace.com.br",
    description:
      "Aplicativo de compatibilidade e conversas em tempo real.",
  },
  {
    name: "Aura UI",
    url: "https://aura.toolspace.com.br",
    description:
      "Documentação do design system Aura UI, com componentes e temas.",
  },
  {
    name: "Portfólio",
    url: "https://adilson.toolspace.com.br",
    description: "Este site — portfólio, estúdio 3D, guias e currículo.",
  },
];

export interface TechGroup {
  title: string;
  items: string[];
}

export const techGroups: TechGroup[] = [
  {
    title: "Front-end web",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "shadcn/ui",
    ],
  },
  {
    title: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    title: "Back-end & tempo real",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Socket.io",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    title: "IA & velocidade de entrega",
    items: [
      "Cursor",
      "Claude",
      "ChatGPT / OpenAI",
      "Google Gemini",
      "APIs de LLM (Groq & OpenRouter)",
      "Visão computacional",
      "Prompt engineering",
    ],
  },
  {
    title: "Design system, 3D & motion",
    items: [
      "Aura UI",
      "Three.js",
      "WebGL",
      "Motion",
      "Radix UI",
      "Tailwind v4",
    ],
  },
  {
    title: "Infra, testes & qualidade",
    items: [
      "Cloudflare Pages",
      "Vercel",
      "Render",
      "GitHub",
      "Git",
      "pnpm",
      "Jest",
      "Testing Library",
      "Vitest",
      "ESLint",
    ],
  },
];

export interface ActivityItem {
  period: string;
  title: string;
  description: string;
}

// Recent, verifiable movements — newest first.
export const activity: ActivityItem[] = [
  {
    period: "Nov 2026",
    title: "Portfólio 3D e hub SEO em adilson.toolspace.com.br",
    description:
      "Experiência WebGL contínua com Estúdio 3D interativo, páginas de serviços, estudos de caso e deploy estático na Cloudflare Pages.",
  },
  {
    period: "Nov 2026",
    title: "Ecossistema de subdomínios no ar",
    description:
      "ENEM, Medicina, Residência, Sintonia e a documentação do Aura UI operando em subdomínios próprios.",
  },
  {
    period: "Nov 2026",
    title: "Rodadas de evolução do Toolspace",
    description:
      "Centenas de novas ferramentas e calculadoras nos hubs ENEM e Medicina, todas cobertas por testes automatizados.",
  },
  {
    period: "2026",
    title: "Aura UI publicado",
    description:
      "Design system próprio em monorepo, com pacotes npm (aura-ui-*) e documentação pública.",
  },
  {
    period: "2026",
    title: "Toolspace em escala",
    description:
      "Mais de 400 ferramentas gratuitas, hubs temáticos, SEO e aplicativo Android na mesma plataforma.",
  },
  {
    period: "2025",
    title: "Produto próprio em operação",
    description:
      "Lançamento e evolução contínua do Toolspace: catálogo, monetização e melhoria de performance.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: ReadonlyArray<FaqItem> = [
  {
    question: "Como começamos um projeto ou ferramenta?",
    answer:
      "Você me conta qual é o objetivo do negócio, quem vai usar e o que já existe hoje (textos, marca ou referência). A partir dessa conversa inicial, desenho o escopo recomendado, as prioridades e uma proposta clara antes de qualquer código.",
  },
  {
    question:
      "Como você consegue entregar rápido mantendo código limpo e personalizado?",
    answer:
      "Combino engenharia assistida por IA no dia a dia (Cursor, Claude, ChatGPT e Google Gemini) com componentes reutilizáveis próprios (Aura UI) e a base validada do Toolspace. A IA acelera prototipagem, revisão de bordas e testes automatizados — enquanto arquitetura, design 3D, SEO e qualidade final seguem sob controle técnico rigoroso.",
  },
  {
    question: "Você também melhora ou refaz sites e sistemas existentes?",
    answer:
      "Sim. Podemos revisar a interface atual, corrigir lentidão no celular, organizar a navegação para gerar mais pedidos de orçamento no WhatsApp e modernizar o front-end mantendo o que já funciona no seu domínio.",
  },
  {
    question:
      "Você cria calculadoras interativas, ferramentas online e micro-SaaS exclusivos?",
    answer:
      "Sim. Além de sites institucionais, desenvolvo calculadoras de orçamento, simuladores, catálogos interativos e ferramentas online completas — aplicando na prática a experiência de construção do Toolspace, que reúne mais de 400 ferramentas no ar.",
  },
  {
    question:
      "Os sites e ferramentas vêm preparados para celular e Google (SEO)?",
    answer:
      "Sim. Todo projeto nasce responsivo (mobile-first), com carregamento rápido, metadados configurados, dados estruturados (JSON-LD), estrutura semântica e foco em facilitar que clientes encontrem seus serviços no Google e em buscadores com IA.",
  },
  {
    question:
      "Qual a diferença entre um modelo pronto personalizável e um projeto sob medida?",
    answer:
      "Nos modelos personalizáveis, partimos de uma base já validada (como clínicas/estética, veículos, cursos/autoescolas ou eventos) e adaptamos à sua marca e oferta com lançamento mais ágil. No sob medida, a arquitetura, regras e integrações são desenhadas do zero para o seu fluxo.",
  },
  {
    question: "Como são definidos prazo, etapas e proposta antes do início?",
    answer:
      "Tudo depende do escopo, das integrações necessárias e dos materiais disponíveis. Antes de começar, você recebe uma proposta transparente com entregas por etapa, prazo estimado, valor combinado e condições de suporte pós-lançamento.",
  },
];
