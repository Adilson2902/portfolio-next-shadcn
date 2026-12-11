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
      "Hubs temáticos de ENEM, Medicina e Residência Médica dentro da plataforma",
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
    url: "https://www.toolspace.com.br/enem",
    description:
      "Hub de estudos para o ENEM com calculadoras, exercícios e simulados.",
  },
  {
    name: "Medicina",
    url: "https://www.toolspace.com.br/medicina",
    description:
      "Hub toolspaceMed de Medicina: MedBot com IA, flashcards e simulados.",
  },
  {
    name: "Residência",
    url: "https://www.toolspace.com.br/residencia",
    description:
      "Hub de Residência Médica com ferramentas e materiais de estudo.",
  },
  {
    name: "Maratona",
    url: "https://www.toolspace.com.br/maratona",
    description:
      "Hub de maratona de cinema: ordem para assistir, estreias e guias de franquias.",
  },
  {
    name: "Imóveis",
    url: "https://www.toolspace.com.br/imoveis",
    description:
      "Hub de imóveis: IPTU, financiamento, ITBI, FGTS e calculadoras de aluguel.",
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
    name: "toolspaceDev",
    url: "https://dev.toolspace.com.br",
    description:
      "Do backlog ao PR com o agente de código que você escolher: fluxo de desenvolvimento com IA.",
  },
  {
    name: "Crédito",
    url: "https://credito.toolspace.com.br",
    description:
      "Simulador de financiamento imobiliário e de veículos: SAC vs Price, com tabela de amortização.",
  },
  {
    name: "Energia",
    url: "https://energia.toolspace.com.br",
    description:
      "Calculadora de conta de luz e consumo por aparelho, em kWh e reais.",
  },
  {
    name: "Tabela FIPE",
    url: "https://fipe.toolspace.com.br",
    description:
      "Preços de carros pela Tabela FIPE 2026, com visualização 3D dos modelos.",
  },
  {
    name: "Fitness",
    url: "https://fitness.toolspace.com.br",
    description:
      "Gerador de treino com visualização 3D, dieta com IA e calculadoras de saúde.",
  },
  {
    name: "MEI",
    url: "https://mei.toolspace.com.br",
    description:
      "Ferramentas para MEI e Simples Nacional: CNAEs, DAS, Fator R e DASN.",
  },
  {
    name: "VidaSim",
    url: "https://vidasim.toolspace.com.br",
    description:
      "Simulador de vida brasileiro jogável direto no navegador, com carreiras e eventos.",
  },
  {
    name: "Valen Rush",
    url: "https://valenrush.toolspace.com.br",
    description:
      "ARPG anime 3D jogável no navegador e no celular, sem instalar nada.",
  },
  {
    name: "Vitor Masso",
    url: "https://www.vitormasso.com",
    description:
      "Site e app Android de estética e massoterapia: serviços, agendamento e cursos (app em lançamento).",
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
    title: "Ecossistema Toolspace no ar",
    description:
      "Hubs de ENEM, Medicina, Residência, Maratona e Imóveis no Toolspace e produtos temáticos em subdomínios próprios: Crédito, Energia, FIPE, Fitness, MEI, Sintonia, VidaSim, Valen Rush, Aura UI e toolspaceDev.",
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
