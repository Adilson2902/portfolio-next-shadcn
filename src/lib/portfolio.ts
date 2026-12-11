// Contacts and domain corroborated by github.com/Adilson2902, Documents/Adilson2902/README.md,
// and live HTTP 200 verification across all 22 *.toolspace.com.br subdomains.
// Policy: publish only verified facts; never invent employers, dates, degrees, or commercial percentages.
export const profile = {
  name: "Adilson Adriano",
  role: "Desenvolvedor Front-end & Full-Stack",
  roleEn: "Front-end & Full-Stack Software Engineer",
  stackSummary:
    "React · Next.js · TypeScript · Rust · React Native · Node.js · Web 3D",
  location: "Maceió, AL — Brasil · Remoto",
  availability:
    "Aberto a vagas Front-end / Full-Stack (CLT, PJ ou Remoto) e projetos",
  headline:
    "Desenvolvedor Front-end e Full-Stack focado em React, Next.js, TypeScript, Rust, React Native, design systems e interfaces Web 3D em produção.",
  bio: "Construo e opero produtos digitais de ponta a ponta — do ecossistema Toolspace (22 subdomínios no ar, +400 ferramentas online e app Android) ao design system Aura UI (154 componentes web, 69 React Native, 33 temas, CLI e MCP), à IDE em Rust toolspaceDev e a experiências 3D em tempo real.",
  email: "nunojraa3@gmail.com",
  professionalEmail: "contato@toolspace.com.br",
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
  | "ide"
  | "game3d"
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
  role: string;
  featured?: boolean;
  description: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  challenge: string;
  delivery: string;
  verifiableHighlights: string[];
  architectureDecisions: string[];
  features: string[];
  architectureHighlights: string[];
  stack: string[];
  url: string;
  repoUrl?: string;
  status: ProjectStatus;
  previewType: ProjectPreviewType;
  previewLabel?: string;
  audience: ProjectAudience;
  accent: string;
  nicheLabel: string;
  commercialPitch: string;
  relatedServiceSlugs: string[];
  relatedArticleSlugs: string[];
}

export function getSubdomainHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

// Describe verifiable engineering scope; never substitute objectives for measured commercial results.
export const projects: Project[] = [
  {
    slug: "toolspace",
    name: "Toolspace",
    category: "Produto próprio",
    number: "01",
    role: "Criador & Engenheiro Full-Stack (Web, Mobile & Dados)",
    featured: true,
    description:
      "Hub central com mais de 400 ferramentas online gratuitas, conectado a 22 subdomínios ativos em produção (produtos, verticais 3D/IA e hubs temáticos) e integrado a um aplicativo Android em Expo.",
    seoTitle:
      "Toolspace — Plataforma com +400 Ferramentas Online & App Android | Estudo de Caso",
    metaDescription:
      "Estudo de caso de engenharia do Toolspace: arquitetura em Next.js, TypeScript, Supabase, 22 subdomínios temáticos independentes, testes automatizados e app Expo.",
    keywords: [
      "Toolspace",
      "plataforma de ferramentas online",
      "arquitetura Next.js TypeScript",
      "SEO programático Next.js",
      "Supabase Expo React Native",
    ],
    challenge:
      "Estruturar e manter mais de 400 utilitários de domínios distintos com busca rápida, SEO programático consistente, isolamento por subdomínio e experiência compartilhada entre web e mobile.",
    delivery:
      "Catálogo modular por temas, 22 subdomínios dedicados no ecossistema *.toolspace.com.br (produtos, verticais 3D/IA, EdTech, Fintech, Fiscal e hubs temáticos), interfaces responsivas e app Android em Expo.",
    verifiableHighlights: [
      "Mais de 400 ferramentas e calculadoras gratuitas em operação contínua em www.toolspace.com.br",
      "Ecossistema distribuído em 22 subdomínios HTTPS ativos cobrindo produtos, verticais 3D/IA e hubs temáticos",
      "Aplicativo Android em Expo integrado à mesma camada de dados Supabase",
      "Suítes de testes automatizados cobrindo as rodadas de expansão de utilitários",
    ],
    architectureDecisions: [
      "Separação por subdomínios temáticos independentes (*.toolspace.com.br) para isolar conteúdo, SEO e ciclo de deploy de cada vertical",
      "Geração estática e rotas otimizadas em Next.js + TypeScript estrito para manter centenas de ferramentas leves no mobile",
      "Camada de dados compartilhada em Supabase para sincronizar recursos entre o portal web e o app Android em Expo",
    ],
    features: [
      "Mais de 400 ferramentas e calculadoras organizadas por categorias e busca rápida",
      "Arquitetura multi-subdomínio conectando produtos próprios, verticais especializadas e hubs temáticos",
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
    previewLabel: "hub://tools",
    audience: "product",
    accent: "#8b5cf6",
    nicheLabel: "Ecossistema SaaS & Utilitários",
    commercialPitch:
      "Arquitetura de referência para portais de ferramentas online, calculadoras interativas e produtos micro-SaaS escaláveis.",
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
    role: "Autor & Engenheiro de Design System (Monorepo, npm & MCP)",
    featured: true,
    description:
      "Design system em monorepo para React 19, Tailwind CSS v4 e React Native com 154 componentes web, 44 efeitos 3D em CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, Registry shadcn, CLI e servidor MCP (npx aura-ui-mcp).",
    seoTitle:
      "Aura UI — Design System 3D (154 Comp. Web, 69 RN, 33 Temas) & MCP | Estudo de Caso",
    metaDescription:
      "Arquitetura do Aura UI: 154 componentes web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, Registry shadcn, CLI e servidor MCP (npx aura-ui-mcp).",
    keywords: [
      "Aura UI",
      "design system React 19",
      "componentes 3D Tailwind v4",
      "React Native design system",
      "servidor MCP aura-ui-mcp",
      "registry shadcn monorepo",
    ],
    challenge:
      "Padronizar tokens, 33 temas visuais, 154 componentes web, 44 efeitos 3D em CSS, 4 cenas WebGL e 69 componentes React Native com compatibilidade React 19 + Tailwind CSS v4 e integração nativa para agentes de IA.",
    delivery:
      "Monorepo em pnpm com pacotes versionados (aura-ui-tailwind, aura-ui-components, aura-ui-effects), Registry shadcn, 154 componentes web, 44 efeitos 3D em CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, CLI e servidor MCP (npx aura-ui-mcp).",
    verifiableHighlights: [
      "154 componentes web, 44 efeitos 3D em CSS, 4 cenas WebGL, 69 componentes React Native e 33 temas visuais em produção (aura.toolspace.com.br)",
      "Registry compatível com shadcn, CLI própria e servidor MCP publicado no npm e GitHub (npx aura-ui-mcp) para consumo direto por agentes e IDEs de IA",
      "Suporte unificado a React 19, Tailwind CSS v4 e React Native em monorepo pnpm com pacotes consumidos neste portfólio",
    ],
    architectureDecisions: [
      "Monorepo modular em pnpm separando tokens, componentes (React 19 e React Native), efeitos 3D/WebGL, Registry shadcn e CLI para tree-shaking e adoção incremental",
      "33 temas visuais construídos sobre tokens CSS nativos alinhados ao Tailwind CSS v4 para alternância sem recomputar estilos em runtime",
      "Servidor MCP dedicado (npx aura-ui-mcp) publicado no npm e GitHub expondo componentes, temas e documentação diretamente a agentes de IA",
      "Isolamento dos 44 efeitos 3D em CSS e 4 cenas WebGL em pacotes dedicados com respeito a reduced-motion",
    ],
    features: [
      "154 componentes web acessíveis e 69 componentes React Native com 33 temas visuais",
      "44 efeitos 3D em CSS (Card3D, LayeredCard, Spotlight, BorderBeam) e 4 cenas WebGL prontas para composição",
      "Registry shadcn, CLI própria e servidor MCP publicado no npm e GitHub (npx aura-ui-mcp)",
      "Documentação interativa pública e demonstração ao vivo em aura.toolspace.com.br",
    ],
    architectureHighlights: [
      "Monorepo gerenciado com pnpm workspaces, versionamento modular e pacotes npm publicados (aura-ui-* e aura-ui-mcp)",
      "Compatibilidade com React 19, Tailwind CSS v4, Registry shadcn e React Native otimizada para Next.js, Vite e Expo",
      "CLI e servidor MCP (Model Context Protocol) facilitando descoberta e geração de interfaces por agentes de IA",
    ],
    stack: ["TypeScript", "React", "React Native", "Tailwind CSS", "pnpm", "MCP"],
    url: "https://aura.toolspace.com.br",
    repoUrl: "https://github.com/Adilson2902/aura-ui-mcp",
    status: "live",
    previewType: "design-system",
    previewLabel: "tokens://3d",
    audience: "product",
    accent: "#a855f7",
    nicheLabel: "Design System, 3D & MCP",
    commercialPitch:
      "Base de engenharia para bibliotecas de componentes multi-plataforma, tokens multi-tema, Registry shadcn e servidores MCP.",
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
    slug: "toolspace-dev",
    name: "toolspaceDev",
    category: "IDE & Agentes IA",
    number: "03",
    role: "Criador & Engenheiro Systems/Full-Stack (Rust, Kanban & IA)",
    featured: true,
    description:
      "IDE em Rust com o quadro Kanban como tela principal; integra tasks do Azure DevOps, Jira, Trello, GitHub, GitLab ou Linear direto a qualquer agente de código em CLI do backlog ao PR.",
    seoTitle:
      "toolspaceDev — IDE em Rust com Kanban & Agentes de Código em CLI | Estudo de Caso",
    metaDescription:
      "Estudo de caso do toolspaceDev (dev.toolspace.com.br): IDE em Rust centrada no quadro Kanban conectando Azure DevOps, Jira, Trello, GitHub, GitLab e Linear a agentes CLI.",
    keywords: [
      "toolspaceDev",
      "IDE em Rust",
      "Kanban agentes IA CLI",
      "Azure DevOps Jira Linear GitHub GitLab",
      "automação backlog ao PR",
    ],
    challenge:
      "Eliminar a fragmentação entre quadros de tarefas externos, terminal, controle de versão Git e múltiplos agentes de código em CLI mantendo desempenho nativo.",
    delivery:
      "IDE com núcleo em Rust e interface Kanban como tela principal conectando Azure DevOps, Jira, Trello, GitHub, GitLab e Linear a qualquer agente de código em CLI, conduzindo tarefas do backlog até a abertura de PR.",
    verifiableHighlights: [
      "Núcleo em Rust projetado para execução local responsiva com o quadro Kanban como tela principal (dev.toolspace.com.br)",
      "Integração unificada de tasks com Azure DevOps, Jira, Trello, GitHub, GitLab e Linear",
      "Orquestração agnóstica de qualquer agente de código em CLI acompanhando o ciclo completo do backlog ao Pull Request",
    ],
    architectureDecisions: [
      "Núcleo em Rust para gerenciar processos de CLI, file watchers e operações Git com baixo overhead de memória e latência",
      "Quadro Kanban adotado como superfície primária de trabalho em vez de abas isoladas de editor, vinculando estado da task à branch e ao agente",
      "Camada de adaptadores desacoplada para provedores de backlog (Azure DevOps, Jira, Trello, GitHub, GitLab, Linear) e agentes CLI intercambiáveis",
    ],
    features: [
      "Quadro Kanban nativo como tela principal com sincronização de tasks multi-provedor",
      "Conectores para Azure DevOps, Jira, Trello, GitHub, GitLab e Linear",
      "Execução e acompanhamento de qualquer agente de código em CLI diretamente a partir do card",
      "Fluxo estruturado do backlog até branch, revisão de diff e Pull Request",
    ],
    architectureHighlights: [
      "Backend local/desktop de alta performance em Rust integrado a UI reativa em TypeScript e React",
      "Abstração de runners CLI para plugar diferentes agentes de IA sem aprisionamento a um único fornecedor",
      "Fluxo Git orientado a cards rastreando contexto da task até o PR",
    ],
    stack: ["Rust", "TypeScript", "React", "CLI / Agentes IA", "Git"],
    url: "https://dev.toolspace.com.br",
    status: "live",
    previewType: "ide",
    previewLabel: "ide://kanban",
    audience: "product",
    accent: "#22d3ee",
    nicheLabel: "IDE Rust & Orquestração de IA",
    commercialPitch:
      "Engenharia de ferramentas para desenvolvedores, integrações Git/Kanban e orquestração prática de agentes de código em CLI.",
    relatedServiceSlugs: [
      "automacoes-assistentes-ia",
      "sistemas-web-agendamentos-catalogos",
    ],
    relatedArticleSlugs: [
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "valen-rush",
    name: "Valen Rush",
    category: "Jogo 3D Web/Mobile",
    number: "04",
    role: "Criador & Engenheiro WebGL / Gameplay 3D",
    featured: true,
    description:
      "ARPG anime de combos 3D grátis no navegador e celular (Crônicas de Valtara) com 4 classes no Dia 1, 12 heróis, combos aéreos, chefes multi-fase e co-op 1–4 sem baixar.",
    seoTitle:
      "Valen Rush — ARPG Anime 3D no Navegador e Celular (WebGL & Co-op) | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Valen Rush (Crônicas de Valtara): ARPG anime de combos 3D em Three.js/WebGL com 4 classes, 12 heróis, chefes multi-fase e co-op 1–4 direto no navegador.",
    keywords: [
      "Valen Rush",
      "Crônicas de Valtara",
      "ARPG 3D navegador Three.js",
      "jogo WebGL mobile",
      "combos aéreos co-op web",
    ],
    challenge:
      "Entregar combate ARPG 3D responsivo com combos aéreos, chefes multi-fase e modo cooperativo diretamente no navegador desktop e mobile sem exigir download de instalador.",
    delivery:
      "ARPG anime 3D em produção em valenrush.toolspace.com.br com 4 classes disponíveis no Dia 1, 12 heróis, mecânicas de combos aéreos, encontros contra chefes multi-fase e co-op para 1 a 4 jogadores.",
    verifiableHighlights: [
      "ARPG anime 3D jogável diretamente no navegador e celular sem download (valenrush.toolspace.com.br)",
      "4 classes no Dia 1, elenco de 12 heróis, sistema de combos aéreos e chefes multi-fase",
      "Suporte a modo cooperativo para 1–4 jogadores sobre arquitetura WebGL/Three.js e tempo real",
    ],
    architectureDecisions: [
      "Renderização WebGL em Three.js acoplada a TypeScript e React para entregar gameplay 3D sem plugins ou instalação",
      "Separação do loop de combate (estados de combo aéreo, janelas de ação e fases de chefe) da camada de HUD em React",
      "Controles adaptativos para teclado/mouse e toque mobile com foco em fluidez no navegador",
    ],
    features: [
      "4 classes jogáveis desde o Dia 1 e 12 heróis no universo Crônicas de Valtara",
      "Combate dinâmico com combos aéreos e batalhas contra chefes multi-fase",
      "Modo cooperativo de 1 a 4 jogadores rodando direto no navegador",
      "Acesso imediato em desktop e celular sem instalação",
    ],
    architectureHighlights: [
      "Engine 3D web sobre Three.js e WebGL com gestão cuidadosa de geometrias e materiais em tempo real",
      "Máquina de estados tipada em TypeScript para habilidades, combos e fases de bosses",
      "Interface HUD em React sincronizada ao estado da arena e sessões co-op em tempo real",
    ],
    stack: ["Three.js", "WebGL", "TypeScript", "React", "Tempo Real"],
    url: "https://valenrush.toolspace.com.br",
    status: "live",
    previewType: "game3d",
    previewLabel: "arpg://3d",
    audience: "product",
    accent: "#f97316",
    nicheLabel: "ARPG 3D WebGL & Co-op",
    commercialPitch:
      "Domínio prático de WebGL, Three.js, loops de interação em tempo real e interfaces gráficas complexas no navegador.",
    relatedServiceSlugs: [
      "sites-3d-interativos-threejs",
      "sistemas-web-agendamentos-catalogos",
    ],
    relatedArticleSlugs: [
      "interfaces-3d-nextjs-rapidas-no-celular",
      "portfolio-e-sites-3d-threejs-nextjs-boas-praticas",
    ],
  },
  {
    slug: "vidasim",
    name: "VidaSim",
    category: "Simulador Web",
    number: "05",
    role: "Criador & Engenheiro Front-end (Simulação & Canvas 2D)",
    featured: true,
    description:
      "Simulador de vida brasileiro online grátis no navegador, 100% em português — 12 capitais, prova do Detran/CNH, 32 carreiras, música, atuação, política, fama, Reality Casa Vigiada BR e 27 cenários 2D.",
    seoTitle:
      "VidaSim — Simulador de Vida Brasileiro no Navegador (27 Cenários 2D) | Estudo de Caso",
    metaDescription:
      "Estudo de caso do VidaSim (vidasim.toolspace.com.br): simulador de vida brasileiro em Next.js, TypeScript, React e Canvas 2D com 12 capitais, 32 carreiras e 27 cenários.",
    keywords: [
      "VidaSim",
      "simulador de vida brasileiro",
      "jogo navegador Canvas 2D",
      "Reality Casa Vigiada BR",
      "Next.js React TypeScript simulação",
    ],
    challenge:
      "Modelar um simulador de vida rico em sistemas interconectados com ambientação brasileira — carreiras, fama, eventos e cenários 2D — rodando leve e instantâneo no navegador.",
    delivery:
      "Simulador 100% em português em vidasim.toolspace.com.br reunindo 12 capitais brasileiras, prova do Detran/CNH, 32 carreiras, trilhas de música, atuação, política e fama, Reality Casa Vigiada BR e 27 cenários 2D.",
    verifiableHighlights: [
      "Simulador brasileiro 100% em português rodando grátis no navegador (vidasim.toolspace.com.br)",
      "12 capitais, 32 carreiras, prova do Detran/CNH e trilhas de música, atuação, política, fama e Reality Casa Vigiada BR",
      "27 cenários interativos renderizados em Canvas 2D integrados a interface em Next.js, React e Tailwind CSS",
    ],
    architectureDecisions: [
      "Motor de regras de simulação modelado em TypeScript estrito para coordenar atributos, eventos, 32 carreiras e progressão em 12 capitais",
      "Renderização de 27 cenários em Canvas 2D desacoplada dos painéis de decisão em React + Tailwind CSS para manter resposta fluida",
      "Distribuição web em Next.js permitindo acesso imediato sem download em desktop e mobile",
    ],
    features: [
      "Exploração de 12 capitais brasileiras e 27 cenários 2D interativos",
      "32 carreiras, prova do Detran/CNH e progressão de vida em múltiplos ramos",
      "Trilhas dedicadas de música, atuação, política, fama e modo Reality Casa Vigiada BR",
      "Execução 100% no navegador em português com interface responsiva",
    ],
    architectureHighlights: [
      "Gestão modular de estado de simulação em TypeScript garantindo consistência entre eventos, finanças e fama",
      "Integração limpa entre Canvas 2D e componentes de interface React/Next.js",
      "Arquitetura orientada a dados facilitando a expansão de carreiras, eventos e cenários",
    ],
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Canvas 2D"],
    url: "https://vidasim.toolspace.com.br",
    status: "live",
    previewType: "game3d",
    previewLabel: "sim://br",
    audience: "product",
    accent: "#10b981",
    nicheLabel: "Simulador Interativo & Canvas 2D",
    commercialPitch:
      "Engenharia de aplicações ricas em estado, simulações complexas em TypeScript e renderização Canvas 2D no navegador.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "sistemas-web-agendamentos-catalogos",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
    ],
  },
  {
    slug: "sintonia",
    name: "Sintonia",
    category: "Aplicação web",
    number: "06",
    role: "Engenheiro Full-Stack (Front-end & Tempo Real)",
    featured: true,
    description:
      "App de compatibilidade (swipe com % de sintonia), roleta de vídeo ao vivo com consentimento e salas de bate-papo em tempo real sobre Express e Socket.io com ferramentas privadas locais.",
    seoTitle:
      "Sintonia — App de Compatibilidade, Vídeo & Chat em Tempo Real | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Sintonia (sintonia.toolspace.com.br): swipe com % de sintonia, roleta de vídeo ao vivo com consentimento e salas de chat em Vite, React, Express e Socket.io.",
    keywords: [
      "Sintonia app",
      "chat em tempo real Socket.io",
      "roleta de vídeo com consentimento",
      "aplicação web tempo real React",
      "sistema de matching Express",
    ],
    challenge:
      "Construir comunicação bidirecional de baixa latência para compatibilidade (swipe com % de sintonia), roleta de vídeo ao vivo com consentimento explícito e salas de chat preservando dados privados no dispositivo.",
    delivery:
      "Front-end SPA em Vite + React + TypeScript integrado a servidor Express + Socket.io com matching por afinidade, roleta de vídeo com consentimento, salas de bate-papo ao vivo e armazenamento local.",
    verifiableHighlights: [
      "Aplicação full-stack em operação pública em sintonia.toolspace.com.br",
      "Swipe com cálculo de % de sintonia, roleta de vídeo ao vivo com consentimento e salas de chat em tempo real via Socket.io",
      "Separação explícita entre estado efêmero de rede no servidor Express e dados privados salvos localmente no dispositivo",
    ],
    architectureDecisions: [
      "SPA leve em Vite + React + TypeScript para transições instantâneas durante fluxos de swipe, vídeo e chat mobile",
      "Servidor Express acoplado ao Socket.io para gerenciar sinalização, salas, presença e eventos em tempo real com baixa latência",
      "Fluxo de consentimento explícito na roleta de vídeo e persistência client-side para recursos privados",
    ],
    features: [
      "Fluxo de swipe e compatibilidade com percentual de sintonia em tempo real",
      "Roleta de vídeo ao vivo mediada por consentimento explícito entre participantes",
      "Salas de bate-papo em tempo real via WebSocket sobre Express e Socket.io",
      "Quizzes e ferramentas privadas mantidas localmente no navegador com UI mobile-first",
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
    previewLabel: "ws://live",
    audience: "product",
    accent: "#ec4899",
    nicheLabel: "App Social em Tempo Real",
    commercialPitch:
      "Arquitetura aplicada a produtos interativos com WebSocket, vídeo/chat ao vivo, estado sincronizado e foco em privacidade.",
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
    slug: "toolspace-fipe",
    name: "Toolspace FIPE 3D",
    category: "Vertical 3D & Dados",
    number: "07",
    role: "Criador & Engenheiro Full-Stack (Next.js, WebGL & Dados FIPE)",
    featured: false,
    description:
      "Consulta gratuita à Tabela FIPE (carros, motos e caminhões) por marca, modelo, ano, código FIPE ou placa, com showroom 3D interativo, cálculo de IPVA e guia de negociação.",
    seoTitle:
      "Toolspace FIPE 3D — Consulta Tabela FIPE com Showroom WebGL & IPVA | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace FIPE 3D (fipe.toolspace.com.br): consulta à Tabela FIPE por modelo, código ou placa com showroom 3D Three.js, cálculo de IPVA e guia de negociação.",
    keywords: [
      "Toolspace FIPE 3D",
      "consulta Tabela FIPE",
      "showroom 3D Three.js carros",
      "cálculo IPVA Next.js",
    ],
    challenge:
      "Transformar a consulta tradicional da Tabela FIPE em uma experiência visual moderna combinando múltiplos modos de busca (modelo, código FIPE e placa), showroom 3D e utilitários de decisão.",
    delivery:
      "Vertical dedicada em fipe.toolspace.com.br cobrindo carros, motos e caminhões com busca por marca/modelo/ano, código FIPE ou placa, showroom 3D em Three.js/WebGL, cálculo de IPVA e guia de negociação.",
    verifiableHighlights: [
      "Consulta gratuita à Tabela FIPE em produção (fipe.toolspace.com.br) para carros, motos e caminhões",
      "Múltiplos fluxos de pesquisa (marca/modelo/ano, código FIPE e placa) integrados a cálculo de IPVA e guia de negociação",
      "Showroom 3D interativo em Three.js e WebGL otimizado dentro de uma vertical Next.js + Tailwind CSS",
    ],
    architectureDecisions: [
      "Unificação de busca estruturada FIPE com renderização WebGL sob demanda para não penalizar carregamento em smartphones",
      "Tipagem estrita em TypeScript para categorias veiculares (carros, motos, caminhões) e regras de cálculo de IPVA",
      "Subdomínio dedicado (fipe.toolspace.com.br) estruturado para indexação orgânica por marca, modelo e consulta veicular",
    ],
    features: [
      "Consulta completa à Tabela FIPE para carros, motos e caminhões",
      "Busca por marca, modelo e ano, por código FIPE ou por placa",
      "Showroom 3D interativo em WebGL acompanhando a consulta do veículo",
      "Cálculo estimado de IPVA e guia prático de negociação na mesma tela",
    ],
    architectureHighlights: [
      "Next.js e TypeScript entregando páginas leves para busca rápida em redes móveis",
      "Integração de Three.js/WebGL com carregamento progressivo para o showroom 3D",
      "Interface responsiva em Tailwind CSS focada em clareza de valores e comparativos",
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "WebGL", "Tailwind CSS"],
    url: "https://fipe.toolspace.com.br",
    status: "live",
    previewType: "marketplace",
    previewLabel: "fipe://3d",
    audience: "product",
    accent: "#38bdf8",
    nicheLabel: "Vertical Automotiva 3D & Dados",
    commercialPitch:
      "Combinação de dados estruturados, utilitários de cálculo e showrooms 3D em Three.js para verticais automotivas e catálogos.",
    relatedServiceSlugs: [
      "sites-3d-interativos-threejs",
      "calculadoras-ferramentas-micro-saas",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "interfaces-3d-nextjs-rapidas-no-celular",
    ],
  },
  {
    slug: "toolspace-fitness",
    name: "Toolspace Fitness 3D",
    category: "Vertical 3D & IA",
    number: "08",
    role: "Criador & Engenheiro Full-Stack (Next.js, Three.js & IA)",
    featured: false,
    description:
      "Gerador de treino de musculação e HIIT grátis com anamnese PAR-Q em 7 etapas, 42 exercícios em 3D, gerador de dieta brasileira com IA e calculadoras de calorias, macros, água e IMC.",
    seoTitle:
      "Toolspace Fitness 3D — Treinos com 42 Exercícios 3D & Dieta com IA | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace Fitness 3D (fitness.toolspace.com.br): anamnese PAR-Q em 7 etapas, 42 exercícios em 3D Three.js, dieta brasileira com IA e calculadoras nutricionais.",
    keywords: [
      "Toolspace Fitness 3D",
      "gerador de treino 3D Three.js",
      "dieta brasileira com IA",
      "anamnese PAR-Q calculadora macros",
    ],
    challenge:
      "Reunir triagem segura de treino (PAR-Q), demonstração visual tridimensional de execução de exercícios e geração de dieta brasileira personalizada com IA em um fluxo fluido no navegador.",
    delivery:
      "Plataforma fitness gratuita em fitness.toolspace.com.br com anamnese PAR-Q em 7 etapas, gerador de musculação e HIIT, biblioteca de 42 exercícios em 3D, dieta brasileira assistida por IA e calculadoras de calorias, macros, água e IMC.",
    verifiableHighlights: [
      "Fluxo completo em produção (fitness.toolspace.com.br) com anamnese PAR-Q em 7 etapas para treinos de musculação e HIIT",
      "Biblioteca visual com 42 exercícios em 3D em Three.js integrada ao plano gerado",
      "Gerador de dieta brasileira com IA acompanhado de calculadoras de calorias, macronutrientes, água e IMC",
    ],
    architectureDecisions: [
      "Questionário guiado PAR-Q em 7 etapas modelado em TypeScript para estruturar restrições, objetivos e nível antes da montagem do treino",
      "Visualização de 42 exercícios em 3D sobre Three.js carregada sob demanda para manter fluidez no celular",
      "Integração de IA / LLMs para sugestão de dieta adaptada a alimentos brasileiros combinada a fórmulas determinísticas de calorias, macros, água e IMC",
    ],
    features: [
      "Anamnese PAR-Q em 7 etapas para geração de treinos de musculação e HIIT",
      "42 exercícios demonstrados em 3D diretamente no navegador",
      "Gerador de dieta brasileira com IA adaptado à rotina e objetivo do usuário",
      "Calculadoras integradas de calorias, macronutrientes, hidratação e IMC",
    ],
    architectureHighlights: [
      "Next.js, TypeScript e Tailwind CSS estruturando jornada multi-etapa responsiva",
      "Renderização Three.js otimizada para demonstrar 42 movimentos sem pesar a página inicial",
      "Combinação de cálculos nutricionais determinísticos e geração contextual via APIs de LLMs",
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "IA / LLMs", "Tailwind CSS"],
    url: "https://fitness.toolspace.com.br",
    status: "live",
    previewType: "booking",
    previewLabel: "fit://3d",
    audience: "product",
    accent: "#22c55e",
    nicheLabel: "Saúde, Treino 3D & IA",
    commercialPitch:
      "Experiências interativas unindo fluxos guiados, visualizações 3D em Three.js e personalização via IA para saúde e bem-estar.",
    relatedServiceSlugs: [
      "sites-3d-interativos-threejs",
      "automacoes-assistentes-ia",
      "calculadoras-ferramentas-micro-saas",
    ],
    relatedArticleSlugs: [
      "interfaces-3d-nextjs-rapidas-no-celular",
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
    ],
  },
  {
    slug: "toolspace-med",
    name: "toolspaceMed (Medicina IA)",
    category: "EdTech & IA",
    number: "09",
    role: "Criador & Engenheiro Full-Stack (Next.js, Supabase & IA)",
    featured: false,
    description:
      "Plataforma de estudos de Medicina com IA (MedSynapse) — tire dúvidas no MedBot, gere flashcards a partir de PDFs e realize simulados por especialidade.",
    seoTitle:
      "toolspaceMed (Medicina IA) — MedSynapse, MedBot & Flashcards PDF | Estudo de Caso",
    metaDescription:
      "Estudo de caso do toolspaceMed (medicina.toolspace.com.br): plataforma de estudos de Medicina com MedSynapse, assistente MedBot, flashcards de PDFs e simulados em Next.js e Supabase.",
    keywords: [
      "toolspaceMed",
      "MedSynapse MedBot IA",
      "flashcards a partir de PDF",
      "plataforma estudos medicina Next.js Supabase",
    ],
    challenge:
      "Integrar tutoria assistida por IA, extração de flashcards a partir de apostilas em PDF e simulados organizados por especialidade médica em uma experiência contínua e rápida.",
    delivery:
      "Vertical médica em produção em medicina.toolspace.com.br (MedSynapse) reunindo o assistente MedBot para dúvidas clínicas/acadêmicas, gerador de flashcards via PDF e simulados por especialidade sobre Next.js e Supabase.",
    verifiableHighlights: [
      "Plataforma MedSynapse em operação pública em medicina.toolspace.com.br",
      "Assistente MedBot baseado em IA integrado ao fluxo de revisão e resolução de dúvidas",
      "Geração de flashcards a partir de documentos PDF e simulados filtrados por especialidade médica",
    ],
    architectureDecisions: [
      "Supabase estruturando persistência de decks, questões e progresso de estudo com segurança e autenticação",
      "Pipeline de processamento de PDF integrado a LLMs para transformar material denso em flashcards estruturados",
      "Separação do subdomínio medicina.toolspace.com.br para aprofundar taxonomia por especialidade e SEO educacional",
    ],
    features: [
      "MedBot: assistente com IA para tirar dúvidas durante o estudo de Medicina",
      "Geração automática de flashcards estruturados a partir de arquivos PDF",
      "Simulados organizados por especialidade médica no ambiente MedSynapse",
      "Interface responsiva em Next.js e Tailwind CSS para revisão em desktop ou celular",
    ],
    architectureHighlights: [
      "Next.js + TypeScript integrados a Supabase para persistência e consultas rápidas",
      "Camada de IA / LLMs encapsulada com prompts orientados a estudo estruturado",
      "Organização modular facilitando adição contínua de questões e ferramentas médicas",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "IA / LLMs", "Tailwind CSS"],
    url: "https://medicina.toolspace.com.br",
    status: "live",
    previewType: "dashboard",
    previewLabel: "med://ia",
    audience: "product",
    accent: "#06b6d4",
    nicheLabel: "EdTech Médica & Assistente IA",
    commercialPitch:
      "Arquitetura de plataformas educacionais com LLMs, processamento de PDFs, bancos de questões e persistência em Supabase.",
    relatedServiceSlugs: [
      "automacoes-assistentes-ia",
      "calculadoras-ferramentas-micro-saas",
    ],
    relatedArticleSlugs: [
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
    ],
  },
  {
    slug: "toolspace-enem",
    name: "Toolspace ENEM",
    category: "EdTech & Simulados",
    number: "10",
    role: "Criador & Engenheiro Front-end (Next.js & SEO Programático)",
    featured: false,
    description:
      "Hub de estudos gratuito para o ENEM com calculadora de nota TRI, pesos do SISU, simulados, revisão rápida e redação diretamente no navegador.",
    seoTitle:
      "Toolspace ENEM — Calculadora TRI, Pesos SISU, Simulados & Redação | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace ENEM (enem.toolspace.com.br): hub de estudos gratuito em Next.js com calculadora de nota TRI, pesos do SISU, simulados, revisão e redação.",
    keywords: [
      "Toolspace ENEM",
      "calculadora nota TRI ENEM",
      "pesos SISU simulados",
      "hub educacional Next.js SEO",
    ],
    challenge:
      "Concentrar ferramentas essenciais de preparação para o ENEM — cálculo TRI, simulação de pesos do SISU, simulados e redação — com carregamento instantâneo para estudantes no celular.",
    delivery:
      "Subdomínio dedicado em enem.toolspace.com.br com calculadora de nota TRI, simulador de pesos do SISU, banco de simulados, modos de revisão rápida e suporte à prática de redação.",
    verifiableHighlights: [
      "Hub gratuito em produção (enem.toolspace.com.br) focado na jornada completa do estudante do ENEM",
      "Calculadora de nota TRI e simulador de pesos do SISU com cálculo imediato no navegador",
      "Simulados, revisão rápida e ferramentas de redação estruturadas com SEO técnico para busca orgânica",
    ],
    architectureDecisions: [
      "Subdomínio próprio (enem.toolspace.com.br) isolando arquitetura de informação e SEO para termos educacionais de alta demanda",
      "Cálculos de nota TRI e pesos do SISU executados client-side em TypeScript para resposta instantânea sem latência de servidor",
      "Páginas estáticas e leves em Next.js + Tailwind CSS pensadas para conexões móveis",
    ],
    features: [
      "Calculadora de estimativa de nota TRI por área de conhecimento",
      "Simulação de médias ponderadas com os pesos do SISU",
      "Simulados interativos e módulos de revisão rápida no navegador",
      "Espaço dedicado para estruturação e treino de redação ENEM",
    ],
    architectureHighlights: [
      "Next.js e TypeScript estrito com fórmulas testáveis e carregamento veloz",
      "SEO técnico estruturado para cada calculadora e trilha de revisão",
      "Design responsivo mobile-first em Tailwind CSS",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Técnico"],
    url: "https://enem.toolspace.com.br",
    status: "live",
    previewType: "hub",
    previewLabel: "enem://tri",
    audience: "product",
    accent: "#a855f7",
    nicheLabel: "EdTech ENEM & SISU",
    commercialPitch:
      "Hubs educacionais de alto alcance com calculadoras instantâneas, simulados e SEO programático em Next.js.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "criacao-de-sites-profissionais",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "toolspace-residencia",
    name: "Toolspace Residência",
    category: "EdTech Médica",
    number: "11",
    role: "Criador & Engenheiro Full-Stack (Next.js & Supabase)",
    featured: false,
    description:
      "Hub dedicado à preparação para Residência Médica com guias, banco de questões, simulados, cronograma e fluxo de revisão.",
    seoTitle:
      "Toolspace Residência — Banco de Questões, Simulados & Cronograma | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace Residência (residencia.toolspace.com.br): plataforma de preparação para Residência Médica em Next.js e Supabase com questões, simulados e revisão.",
    keywords: [
      "Toolspace Residência",
      "preparação residência médica",
      "banco de questões simulados",
      "Next.js Supabase EdTech",
    ],
    challenge:
      "Organizar a rotina intensa de preparação para provas de Residência Médica unindo guias de estudo, resolução de questões, simulados e planejamento de revisão em um único ambiente.",
    delivery:
      "Subdomínio especializado em residencia.toolspace.com.br oferecendo guias temáticos, banco de questões, simulados práticos, cronograma configurável e fluxo estruturado de revisão.",
    verifiableHighlights: [
      "Subdomínio dedicado à Residência Médica operando em residencia.toolspace.com.br",
      "Combinação de guias estruturados, banco de questões, simulados e cronograma de revisão",
      "Base tecnológica unificada em Next.js, TypeScript e Supabase integrada ao ecossistema Toolspace",
    ],
    architectureDecisions: [
      "Modelagem de questões, cadernos de simulados e ciclos de revisão sobre Supabase + TypeScript estrito",
      "Isolamento do subdomínio residencia.toolspace.com.br para atender o público pós-graduação separadamente do hub de graduação",
      "Interface limpa e sem distrações em Tailwind CSS otimizada para sessões longas de estudo",
    ],
    features: [
      "Guias de preparação organizados por grandes áreas da Residência Médica",
      "Banco de questões e simulados com acompanhamento direto no navegador",
      "Cronograma de estudos e fluxo dedicado de revisão periódica",
      "Navegação leve e responsiva em Next.js + Tailwind CSS",
    ],
    architectureHighlights: [
      "Next.js com renderização otimizada para páginas de guias e exercícios",
      "Supabase atuando na organização e persistência de dados acadêmicos",
      "Contratos TypeScript reutilizados entre módulos de questões e cronograma",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    url: "https://residencia.toolspace.com.br",
    status: "live",
    previewType: "dashboard",
    previewLabel: "res://med",
    audience: "product",
    accent: "#14b8a6",
    nicheLabel: "Preparação p/ Residência Médica",
    commercialPitch:
      "Sistemas de estudo e avaliação com banco de questões, simulados, cronogramas e persistência segura em Supabase.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "sistemas-web-agendamentos-catalogos",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "toolspace-credito",
    name: "Toolspace Crédito",
    category: "Fintech & Simuladores",
    number: "12",
    role: "Criador & Engenheiro Front-end (Simuladores Financeiros & SEO)",
    featured: false,
    description:
      "Simulador gratuito de financiamento de carro, imóvel ou crédito pessoal comparando tabela SAC vs Price, amortização extra e consórcio.",
    seoTitle:
      "Toolspace Crédito — Simulador SAC vs Price, Amortização & Consórcio | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace Crédito (credito.toolspace.com.br): simulador gratuito de financiamento (carro, imóvel e pessoal) com SAC vs Price, amortização extra e consórcio.",
    keywords: [
      "Toolspace Crédito",
      "simulador SAC vs Price",
      "amortização extra financiamento",
      "simulador financiamento consórcio Next.js",
    ],
    challenge:
      "Tornar transparente a matemática de financiamentos de carro, imóvel e crédito pessoal — comparando SAC, Price, amortizações extras e consórcio com feedback imediato.",
    delivery:
      "Vertical financeira gratuita em credito.toolspace.com.br com simuladores interativos lado a lado de tabela SAC vs Price, cálculo de amortização extraordinária e comparação com consórcio.",
    verifiableHighlights: [
      "Vertical financeira ativa em credito.toolspace.com.br cobrindo carro, imóvel e crédito pessoal",
      "Comparação interativa entre tabela SAC e tabela Price, simulação de amortização extra e consórcio",
      "Motor matemático determinístico em TypeScript com páginas otimizadas para SEO técnico em Next.js",
    ],
    architectureDecisions: [
      "Funções puras de matemática financeira em TypeScript para garantir previsibilidade no cálculo de parcelas, juros totais e amortização",
      "Visualização comparativa direta (SAC vs Price vs Consórcio) para reduzir fricção na tomada de decisão",
      "Exportação/renderização rápida em Next.js com páginas indexáveis para cada modalidade de crédito",
    ],
    features: [
      "Simulação de financiamento para veículos, imóveis e crédito pessoal",
      "Comparativo claro entre tabela SAC e tabela Price parcela a parcela",
      "Simulador de amortização extra mostrando impacto em prazo e juros",
      "Análise comparativa entre financiamento tradicional e consórcio",
    ],
    architectureHighlights: [
      "Regras financeiras puras e tipadas em TypeScript com resposta instantânea no navegador",
      "SEO técnico voltado a intenções de busca financeiras específicas",
      "Interface responsiva em Tailwind CSS com foco em clareza numérica no celular",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Técnico"],
    url: "https://credito.toolspace.com.br",
    status: "live",
    previewType: "hub",
    previewLabel: "fin://sac",
    audience: "product",
    accent: "#8b5cf6",
    nicheLabel: "Simuladores Financeiros & Crédito",
    commercialPitch:
      "Simuladores financeiros interativos de alta precisão para fintechs, imobiliárias, correspondentes e portais de crédito.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "criacao-de-sites-profissionais",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "toolspace-energia",
    name: "Toolspace Energia",
    category: "Utilidades & Dados",
    number: "13",
    role: "Criador & Engenheiro Front-end (Modelagem de Tarifas & SEO)",
    featured: false,
    description:
      "Simulador de conta de luz baseado em dados ANEEL cobrindo 88 aparelhos elétricos, custo mensal por estado, bandeira tarifária, energia solar e recarga de carro elétrico.",
    seoTitle:
      "Toolspace Energia — Simulador Conta de Luz ANEEL (88 Aparelhos & Solar) | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace Energia (energia.toolspace.com.br): simulador de conta de luz com dados ANEEL para 88 aparelhos, tarifa por estado, bandeiras, energia solar e carro elétrico.",
    keywords: [
      "Toolspace Energia",
      "simulador conta de luz ANEEL",
      "consumo 88 aparelhos elétricos",
      "energia solar recarga carro elétrico",
    ],
    challenge:
      "Estruturar tarifas elétricas brasileiras da ANEEL por estado e bandeira tarifária em um simulador simples capaz de estimar consumo residencial, energia solar e recarga de veículos elétricos.",
    delivery:
      "Vertical dedicada em energia.toolspace.com.br baseada em dados ANEEL, abrangendo 88 aparelhos elétricos, cálculo de custo mensal por estado, bandeiras tarifárias, simulação de energia solar e recarga de carro elétrico.",
    verifiableHighlights: [
      "Simulador em produção (energia.toolspace.com.br) alimentado por base estruturada de dados ANEEL",
      "Catálogo de 88 aparelhos elétricos com estimativa de custo mensal por estado e bandeira tarifária",
      "Módulos dedicados para simulação de economia com energia solar e custo de recarga de carro elétrico",
    ],
    architectureDecisions: [
      "Dataset estruturado em TypeScript reunindo 88 aparelhos, potências típicas e referências tarifárias ANEEL por estado",
      "Cálculo reativo imediato de kWh, bandeira tarifária, payback solar e recarga EV sem necessidade de login",
      "Arquitetura de subdomínio em Next.js otimizada para consultas específicas de consumo elétrico no Google",
    ],
    features: [
      "Simulador de consumo e custo mensal para 88 aparelhos elétricos",
      "Ajuste por estado brasileiro e bandeira tarifária conforme referências ANEEL",
      "Calculadora de dimensionamento e economia com energia solar",
      "Estimativa de custo para recarga doméstica de carro elétrico",
    ],
    architectureHighlights: [
      "Base de dados ANEEL e catálogo de equipamentos fortemente tipados em TypeScript",
      "Next.js e Tailwind CSS garantindo desempenho leve em dispositivos móveis",
      "Estrutura extensível para atualização periódica de tarifas e bandeiras",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Dados ANEEL"],
    url: "https://energia.toolspace.com.br",
    status: "live",
    previewType: "hub",
    previewLabel: "aneel://kwh",
    audience: "product",
    accent: "#eab308",
    nicheLabel: "Utilidades Energéticas & Dados ANEEL",
    commercialPitch:
      "Calculadoras baseadas em bases regulatórias e datasets públicos para empresas de energia solar, mobilidade elétrica e utilities.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "criacao-de-sites-profissionais",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "toolspace-mei",
    name: "Toolspace MEI",
    category: "Fiscal & PME",
    number: "14",
    role: "Criador & Engenheiro Front-end (Simuladores Fiscais & SEO)",
    featured: false,
    description:
      "Hub MEI e Simples Nacional com consulta de CNAEs permitidos, cálculo do DAS mensal, Fator R, simulação tributária e guia da DASN-SIMEI.",
    seoTitle:
      "Toolspace MEI — Consulta CNAE, Cálculo DAS, Fator R & Simples Nacional | Estudo de Caso",
    metaDescription:
      "Estudo de caso do Toolspace MEI (mei.toolspace.com.br): hub MEI e Simples Nacional em Next.js com consulta de CNAEs permitidos, DAS mensal, Fator R e guia DASN-SIMEI.",
    keywords: [
      "Toolspace MEI",
      "consulta CNAE MEI",
      "cálculo DAS Fator R Simples Nacional",
      "guia DASN-SIMEI Next.js",
    ],
    challenge:
      "Simplificar regras fiscais do MEI e do Simples Nacional — como elegibilidade de CNAE, cálculo do DAS, Fator R e entrega da DASN-SIMEI — em ferramentas diretas para microempreendedores.",
    delivery:
      "Hub tributário gratuito em mei.toolspace.com.br oferecendo busca de CNAEs permitidos no MEI, calculadora do DAS mensal, cálculo de Fator R, simulação tributária do Simples Nacional e guia da DASN-SIMEI.",
    verifiableHighlights: [
      "Hub MEI e Simples Nacional ativo em produção em mei.toolspace.com.br",
      "Consulta de CNAEs permitidos, cálculo do DAS mensal, Fator R e simulação tributária",
      "Guia prático da DASN-SIMEI integrado a páginas estruturadas com SEO técnico em Next.js",
    ],
    architectureDecisions: [
      "Tabelas de CNAEs, anexos do Simples Nacional e faixas de Fator R modeladas em TypeScript para validação instantânea no cliente",
      "Separação do subdomínio mei.toolspace.com.br para agrupar consultas fiscais de PMEs com URLs limpas e indexáveis",
      "Interface acessível em Tailwind CSS traduzindo conceitos contábeis em etapas claras",
    ],
    features: [
      "Consulta rápida de CNAEs permitidos para abertura e enquadramento no MEI",
      "Cálculo do valor mensal do DAS e estimativa tributária no Simples Nacional",
      "Simulador de Fator R para avaliar enquadramento entre anexos",
      "Guia objetivo de preenchimento e prazos da declaração anual DASN-SIMEI",
    ],
    architectureHighlights: [
      "Next.js com páginas otimizadas para buscas fiscais recorrentes de microempreendedores",
      "Lógica fiscal isolada em módulos TypeScript fáceis de auditar e atualizar",
      "Experiência mobile-first em Tailwind CSS sem exigir cadastro prévio",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Técnico"],
    url: "https://mei.toolspace.com.br",
    status: "live",
    previewType: "hub",
    previewLabel: "mei://das",
    audience: "product",
    accent: "#6366f1",
    nicheLabel: "Fiscal, MEI & Simples Nacional",
    commercialPitch:
      "Ferramentas fiscais, consultas de CNAE e simuladores tributários pensados para contabilidades digitais e hubs PME.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "criacao-de-sites-profissionais",
    ],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
  },
  {
    slug: "auto-escola-manager",
    name: "Auto Escola Manager",
    category: "Estudo arquitetural · Dashboard",
    number: "15",
    role: "Engenheiro Front-end (UI & Fluxos Administrativos)",
    featured: false,
    description:
      "Interface administrativa modular para gestão de alunos, instrutores, frota de veículos e agenda de aulas práticas de uma autoescola.",
    seoTitle:
      "Auto Escola Manager — Sistema de Gestão e Agenda para Autoescolas | Estudo de Caso",
    metaDescription:
      "Estudo arquitetural de painel web administrativo em React, TypeScript e Tailwind CSS para controle de alunos, instrutores, frota e aulas práticas.",
    keywords: [
      "sistema para autoescola",
      "gestão de alunos e aulas práticas",
      "dashboard administrativo React",
      "arquitetura dashboard TypeScript",
    ],
    challenge:
      "Consolidar agenda diária, disponibilidade de instrutores, frota e cadastros administrativos em uma interface clara e sem conflitos de operação.",
    delivery:
      "Dashboard administrativo, telas de cadastro filtráveis e fluxos de agendamento com dados de exemplo prontos para integração com API.",
    verifiableHighlights: [
      "Módulos independentes para alunos, instrutores, frota e grade de aulas",
      "Fluxo de agendamento estruturado para reduzir sobreposição de horários",
      "Camada de UI tipada em TypeScript pronta para acoplar a Supabase ou NestJS",
    ],
    architectureDecisions: [
      "Componentização por domínio administrativo para permitir evolução independente entre agenda e cadastros",
      "Tipagem estrita dos estados de agendamento e filtros para facilitar integração posterior com backend REST/SQL",
      "Layout responsivo com foco em leitura rápida de grade diária e status operacionais",
    ],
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
      "Arquitetura modular de painel administrativo adaptável a escolas técnicas, cursos e operações com agenda e frota.",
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
    category: "Estudo arquitetural · Web & Mobile",
    number: "16",
    role: "Engenheiro Full-Stack (Next.js, React Native & Supabase)",
    featured: false,
    description:
      "Hub automotivo multiplataforma voltado a catálogos filtráveis de veículos, páginas de SEO local e painel de lojistas em Maceió e Alagoas.",
    seoTitle:
      "Veículos Maceió — Portal Automotivo Web & App Mobile | Estudo de Caso",
    metaDescription:
      "Arquitetura de catálogo automotivo em Next.js, React Native e Supabase: filtros de estoque, páginas locais de SEO e painel para lojas de veículos.",
    keywords: [
      "catálogo automotivo Next.js",
      "portal de anúncios de carros",
      "sistema web e mobile Supabase",
      "React Native Next.js marketplace",
    ],
    challenge:
      "Conectar busca filtrável de veículos com SEO local na web e sincronização de estoque entre painel de revendas e aplicativo mobile.",
    delivery:
      "Catálogo filtrável, páginas otimizadas para buscas regionais, painel para empresas e estrutura mobile em React Native sobre Supabase.",
    verifiableHighlights: [
      "Contratos de dados compartilhados entre portal Next.js e aplicativo React Native",
      "Busca e filtragem multi-critério (marca, modelo, ano, faixa de preço e cidade)",
      "Persistência de anúncios, imagens e autenticação de lojistas estruturada em Supabase",
    ],
    architectureDecisions: [
      "Next.js escolhido para páginas de listagem e detalhe indexáveis com foco em SEO regional",
      "Supabase centralizando banco relacional, storage de imagens e autenticação para web e mobile",
      "Alinhamento de contratos de dados para reutilizar regras de listagem entre Next.js e React Native",
    ],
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
      "Base web e mobile para catálogos filtráveis, marketplaces regionais e gestão de estoque com SEO local.",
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
    category: "Estudo arquitetural · Web & Mobile",
    number: "17",
    role: "Engenheiro Front-end & Mobile (Next.js & React Native)",
    featured: false,
    description:
      "Plataforma digital para apresentação de procedimentos de estética e massoterapia integrada a fluxo mobile-first de agendamento e visão administrativa.",
    seoTitle:
      "Estetico Masso — Site, Catálogo de Serviços & Agenda para Clínicas | Estudo de Caso",
    metaDescription:
      "Projeto web e mobile em Next.js, React Native e TypeScript para clínicas: vitrine de tratamentos, fluxo de agendamento online e interface administrativa.",
    keywords: [
      "agendamento online Next.js",
      "site e app para clínicas",
      "Next.js React Native TypeScript",
      "arquitetura agendamento mobile-first",
    ],
    challenge:
      "Integrar a descoberta de tratamentos à solicitação de horário no celular com o mínimo de fricção, mantendo organização operacional para a equipe.",
    delivery:
      "Site vitrine, catálogo detalhado de serviços, jornada de agendamento mobile-first e telas administrativas e mobile.",
    verifiableHighlights: [
      "Jornada mobile-first unindo catálogo de procedimentos e escolha de horário",
      "Hierarquia semântica em Next.js + TypeScript estruturada para SEO local",
      "Base complementar em React Native para acompanhamento operacional",
    ],
    architectureDecisions: [
      "Priorização de fluxo responsivo no smartphone como caminho principal do agendamento",
      "Separação limpa entre vitrine pública otimizada para SEO e visão administrativa de horários",
      "Reaproveitamento de modelos TypeScript entre interface web e telas React Native",
    ],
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
      "Arquitetura reutilizável de vitrine e reserva online para clínicas, estúdios e prestadores com agenda recorrente.",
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
    category: "Estudo arquitetural · Web, Mobile & API",
    number: "18",
    role: "Engenheiro Full-Stack (Next.js, Expo & NestJS)",
    featured: false,
    description:
      "Plataforma multiplataforma para eventos e casamentos com páginas comemorativas, confirmação de presença (RSVP) e API em NestJS para listas de presentes.",
    seoTitle:
      "Sites para Casamento — Plataforma de Eventos, RSVP & Listas | Estudo de Caso",
    metaDescription:
      "Plataforma web, mobile e API para eventos em Next.js, Expo e NestJS: páginas personalizadas, RSVP mobile e gestão de listas de presentes.",
    keywords: [
      "lista de presentes online NestJS",
      "plataforma de eventos Next.js Expo",
      "sistema RSVP casamento",
      "arquitetura NestJS Next.js Expo",
    ],
    challenge:
      "Unificar informações do evento, RSVP mobile acessível para convidados e gerenciamento de listas de presentes sobre uma API consistente.",
    delivery:
      "Interfaces web em Next.js, aplicativo complementar em Expo e API modular em NestJS para itens e reservas de presentes.",
    verifiableHighlights: [
      "Stack integrada ponta a ponta com Next.js (web), Expo (mobile) e NestJS (API)",
      "Fluxo de RSVP e compartilhamento otimizado para links abertos no celular",
      "API dedicada em NestJS para gerenciar listas, itens e status de reserva",
    ],
    architectureDecisions: [
      "NestJS adotado no backend para modularizar regras de lista de presentes, reservas e validações em TypeScript",
      "Next.js para páginas públicas rápidas e fáceis de compartilhar por link entre convidados",
      "Expo utilizado como camada mobile compartilhando contratos da API NestJS",
    ],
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
      "Arquitetura full-stack (Next.js + Expo + NestJS) aplicável a plataformas de eventos, RSVP e listas interativas.",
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

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getLiveProjects(): Project[] {
  return projects.filter((project) => project.status === "live");
}

export type ContactIntentId =
  | "hiring"
  | "product"
  | "consulting"
  | "partnership";

export interface ContactIntent {
  id: ContactIntentId;
  label: string;
  emailSubject: string;
  whatsappText: string;
}

export const contactIntents: ReadonlyArray<ContactIntent> = [
  {
    id: "hiring",
    label: "Vaga / Recrutamento",
    emailSubject:
      "Oportunidade de vaga — Desenvolvedor Front-end / Full-Stack",
    whatsappText:
      "Olá, Adilson! Vi seu portfólio e currículo e gostaria de conversar sobre uma oportunidade de vaga (Front-end / Full-Stack).",
  },
  {
    id: "product",
    label: "Projeto / Produto",
    emailSubject: "Projeto web, aplicativo mobile ou ferramenta SaaS",
    whatsappText:
      "Olá, Adilson! Vi seus projetos no portfólio e gostaria de conversar sobre desenvolver um produto, site ou sistema web.",
  },
  {
    id: "consulting",
    label: "Consultoria Técnica / UI 3D",
    emailSubject:
      "Consultoria técnica em React, Next.js, Design System ou Web 3D",
    whatsappText:
      "Olá, Adilson! Gostaria de conversar sobre consultoria técnica em React/Next.js, design system ou interface 3D.",
  },
  {
    id: "partnership",
    label: "Parceria",
    emailSubject: "Contato sobre parceria técnica ou de produto",
    whatsappText:
      "Olá, Adilson! Gostaria de conversar sobre uma parceria técnica ou projeto em conjunto.",
  },
];

export type LiveSiteCategory = "product" | "vertical" | "hub";

export interface LiveSite {
  name: string;
  url: string;
  description: string;
  category: LiveSiteCategory;
}

// All 22 *.toolspace.com.br subdomains verified live (HTTP 200) — keep in sync with real deployments.
export const liveSites: LiveSite[] = [
  // Flagship Products & Apps (7)
  {
    name: "Toolspace",
    url: "https://www.toolspace.com.br",
    description:
      "Hub central com mais de 400 ferramentas online gratuitas organizadas por temas e app Android em Expo.",
    category: "product",
  },
  {
    name: "Aura UI",
    url: "https://aura.toolspace.com.br",
    description:
      "Design system React 19 + Tailwind v4 + React Native: 154 componentes web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 comp. RN, 33 temas, Registry shadcn, CLI e MCP.",
    category: "product",
  },
  {
    name: "toolspaceDev",
    url: "https://dev.toolspace.com.br",
    description:
      "IDE em Rust com Kanban como tela principal integrando Azure DevOps, Jira, Trello, GitHub, GitLab e Linear a agentes CLI do backlog ao PR.",
    category: "product",
  },
  {
    name: "Valen Rush",
    url: "https://valenrush.toolspace.com.br",
    description:
      "ARPG anime de combos 3D grátis no navegador e celular (Crônicas de Valtara) com 4 classes, 12 heróis, chefes multi-fase e co-op 1–4.",
    category: "product",
  },
  {
    name: "VidaSim",
    url: "https://vidasim.toolspace.com.br",
    description:
      "Simulador de vida brasileiro grátis no navegador: 12 capitais, Detran/CNH, 32 carreiras, fama, Reality Casa Vigiada BR e 27 cenários 2D.",
    category: "product",
  },
  {
    name: "Sintonia",
    url: "https://sintonia.toolspace.com.br",
    description:
      "App de compatibilidade (swipe com % de sintonia), roleta de vídeo ao vivo com consentimento e salas de chat em tempo real via Socket.io.",
    category: "product",
  },
  {
    name: "Portfólio 3D",
    url: "https://adilson.toolspace.com.br",
    description:
      "Este site — portfólio de engenharia, Estúdio 3D WebGL, 18 estudos de caso, guias técnicos e currículo web/PDF ATS.",
    category: "product",
  },

  // Specialized Live Verticals (8)
  {
    name: "Toolspace FIPE 3D",
    url: "https://fipe.toolspace.com.br",
    description:
      "Consulta gratuita à Tabela FIPE (carros, motos e caminhões) por marca, modelo, código ou placa com showroom 3D, cálculo de IPVA e guia de negociação.",
    category: "vertical",
  },
  {
    name: "Toolspace Fitness 3D",
    url: "https://fitness.toolspace.com.br",
    description:
      "Gerador de treino de musculação e HIIT com anamnese PAR-Q em 7 etapas, 42 exercícios em 3D, dieta brasileira com IA e calculadoras de calorias, macros e IMC.",
    category: "vertical",
  },
  {
    name: "Medicina IA (toolspaceMed)",
    url: "https://medicina.toolspace.com.br",
    description:
      "Plataforma de estudos de Medicina com IA (MedSynapse): dúvidas no MedBot, flashcards a partir de PDFs e simulados por especialidade.",
    category: "vertical",
  },
  {
    name: "ENEM",
    url: "https://enem.toolspace.com.br",
    description:
      "Hub de estudos gratuito para o ENEM com calculadora de nota TRI, pesos do SISU, simulados, revisão rápida e redação no navegador.",
    category: "vertical",
  },
  {
    name: "Residência Médica",
    url: "https://residencia.toolspace.com.br",
    description:
      "Hub dedicado à preparação para Residência Médica com guias, banco de questões, simulados, cronograma e fluxo de revisão.",
    category: "vertical",
  },
  {
    name: "Toolspace Crédito",
    url: "https://credito.toolspace.com.br",
    description:
      "Simulador gratuito de financiamento de carro, imóvel ou crédito pessoal comparando tabela SAC vs Price, amortização extra e consórcio.",
    category: "vertical",
  },
  {
    name: "Toolspace Energia",
    url: "https://energia.toolspace.com.br",
    description:
      "Simulador de conta de luz baseado em dados ANEEL cobrindo 88 aparelhos elétricos, custo por estado, bandeira tarifária, energia solar e carro elétrico.",
    category: "vertical",
  },
  {
    name: "Toolspace MEI",
    url: "https://mei.toolspace.com.br",
    description:
      "Hub MEI e Simples Nacional com consulta de CNAEs permitidos, cálculo do DAS mensal, Fator R, simulação tributária e guia da DASN-SIMEI.",
    category: "vertical",
  },

  // Thematic Hubs & Shortcuts (7)
  {
    name: "CLT & RH",
    url: "https://clt.toolspace.com.br",
    description:
      "Salário líquido, rescisão CLT, INSS, IRRF, horas extras, 13º e férias.",
    category: "hub",
  },
  {
    name: "Finanças",
    url: "https://financas.toolspace.com.br",
    description:
      "Consignado CLT, quitação de dívidas, juros compostos, CDI e IRPF.",
    category: "hub",
  },
  {
    name: "Impostos & Reforma",
    url: "https://impostos.toolspace.com.br",
    description:
      "Reforma Tributária CBS/IBS/IS, CNPJ alfanumérico, Split Payment e XML NF-e.",
    category: "hub",
  },
  {
    name: "Boleto & CNAB",
    url: "https://boleto.toolspace.com.br",
    description:
      "Validador FEBRABAN, linha digitável, PDF e CNAB 240/400.",
    category: "hub",
  },
  {
    name: "Imóveis",
    url: "https://imoveis.toolspace.com.br",
    description:
      "IPTU, financiamento SAC/Price, ITBI, FGTS, aluguel vs comprar e contratos PDF.",
    category: "hub",
  },
  {
    name: "Veículos & IPVA",
    url: "https://carros.toolspace.com.br",
    description:
      "IPVA à vista vs CDI, custo anual do carro, financiamento e álcool vs gasolina.",
    category: "hub",
  },
  {
    name: "Jogos Online",
    url: "https://jogos.toolspace.com.br",
    description:
      "Hub com 80+ jogos grátis no navegador: VidaSim, Termo, 2048, Sudoku, Xadrez e arcades 3D.",
    category: "hub",
  },
];

export function getLiveSitesByCategory(category: LiveSiteCategory): LiveSite[] {
  return liveSites.filter((site) => site.category === category);
}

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
      "Rust",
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
      "MCP (Model Context Protocol)",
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
      "Experiência WebGL contínua com Estúdio 3D interativo, 18 estudos de caso, currículo web/PDF ATS e deploy estático na Cloudflare Pages.",
  },
  {
    period: "Nov 2026",
    title: "Ecossistema com 22 subdomínios ativos em produção",
    description:
      "Produtos (Toolspace, Aura UI, toolspaceDev em Rust, Valen Rush 3D, VidaSim, Sintonia), 8 verticais (FIPE 3D, Fitness 3D, Medicina IA, ENEM, Residência, Crédito, Energia, MEI) e 7 hubs temáticos no ar.",
  },
  {
    period: "Nov 2026",
    title: "Rodadas de evolução do Toolspace",
    description:
      "Expansão de ferramentas, calculadoras e verticais especializadas (MedSynapse/MedBot, FIPE 3D, Fitness 3D, ENEM, Crédito, Energia e MEI) com testes automatizados.",
  },
  {
    period: "2026",
    title: "Aura UI publicado",
    description:
      "Design system em monorepo para React 19, Tailwind v4 e React Native com 154 componentes web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, Registry shadcn, CLI e servidor MCP (npx aura-ui-mcp).",
  },
  {
    period: "2026",
    title: "Toolspace em escala",
    description:
      "Mais de 400 ferramentas gratuitas, 22 subdomínios especializados, SEO programático e aplicativo Android em Expo na mesma plataforma.",
  },
  {
    period: "2025",
    title: "Produto próprio em operação",
    description:
      "Lançamento e evolução contínua do Toolspace: catálogo, monetização e melhoria de performance.",
  },
];

export interface ResumeSkillCategory {
  label: string;
  labelEn: string;
  items: string[];
}

export interface ResumeTrajectoryItem {
  period: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  stack: string[];
}

export interface ResumeExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
  stack?: string[];
}

export interface ResumeEducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface ResumeLanguageItem {
  language: string;
  level: string;
}

export interface ResumeData {
  headline: string;
  headlineEn: string;
  roleFocus: string;
  locationLabel: string;
  availabilityLabel: string;
  summaryPt: string;
  summaryEn: string;
  coreDifferentialsPt: string[];
  coreDifferentialsEn: string[];
  skillCategories: ResumeSkillCategory[];
  featuredProjectSlugs: string[];
  portfolioProjectNote: {
    name: string;
    url: string;
    repoUrl: string;
    summaryPt: string;
    summaryEn: string;
    stack: string[];
  };
  trajectoryHighlights: ResumeTrajectoryItem[];
  /**
   * Optional confirmed employment history.
   * Populate only with verified companies, titles, and dates.
   */
  experience: ResumeExperienceItem[];
  /**
   * Optional confirmed formal education.
   * Populate only with verified degrees, institutions, and periods.
   */
  education: ResumeEducationItem[];
  /**
   * Optional confirmed languages and proficiency levels.
   */
  languages: ResumeLanguageItem[];
}

export const resume: ResumeData = {
  headline:
    "Desenvolvedor Front-end & Full-Stack | React, Next.js, TypeScript, Rust, React Native & Web 3D",
  headlineEn:
    "Front-end & Full-Stack Software Engineer | React, Next.js, TypeScript, Rust, React Native & Web 3D",
  roleFocus:
    "Engenharia Front-end, Full-Stack TypeScript, Rust, Design Systems, Mobile (React Native/Expo) e Web 3D",
  locationLabel: profile.location,
  availabilityLabel: profile.availability,
  summaryPt:
    "Desenvolvedor Front-end e Full-Stack focado em React, Next.js, TypeScript, Rust, React Native e produtos digitais em produção. Criador do ecossistema Toolspace (22 subdomínios HTTPS ativos, +400 ferramentas online e app Android em Expo), autor do design system Aura UI (154 componentes web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, Registry shadcn, CLI e servidor MCP) e construtor da IDE em Rust toolspaceDev, do ARPG 3D Valen Rush, do VidaSim e de verticais 3D/IA.",
  summaryEn:
    "Front-end & Full-Stack Software Engineer focused on React, Next.js, TypeScript, Rust, React Native, and production web/mobile products. Creator of the Toolspace ecosystem (22 live HTTPS subdomains, 400+ online tools, and Expo Android app), author of the Aura UI design system (154 web components, 44 CSS 3D effects, 4 WebGL scenes, 69 React Native components, 33 themes, shadcn Registry, CLI & MCP server), and builder of the Rust Kanban IDE toolspaceDev, 3D ARPG Valen Rush, VidaSim, and 3D/AI verticals.",
  coreDifferentialsPt: [
    "Operação real de produto em escala: 22 subdomínios HTTPS ativos e +400 ferramentas no ecossistema Toolspace (produtos próprios, 8 verticais 3D/IA/EdTech/Fintech e 7 hubs temáticos)",
    "Arquitetura de Design System próprio (Aura UI — 154 componentes web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, Registry shadcn, CLI e servidor MCP npx aura-ui-mcp)",
    "Entrega ponta a ponta em TypeScript e Rust: Front-end (Next.js/React), IDE desktop/CLI em Rust (toolspaceDev), Mobile (React Native/Expo) e Back-end (Node.js/NestJS/Express/Supabase/PostgreSQL)",
    "Interfaces WebGL/Three.js e jogos/showrooms 3D (Valen Rush, FIPE 3D, Fitness 3D, Estúdio 3D) com orçamento de performance mobile e testes automatizados (Jest / Testing Library / Vitest)",
  ],
  coreDifferentialsEn: [
    "Production product ownership at scale: 22 live HTTPS subdomains and 400+ online tools across the Toolspace ecosystem (flagship products, 8 specialized 3D/AI/EdTech/Fintech verticals, and 7 thematic hubs)",
    "Custom Design System engineering (Aura UI — 154 web components, 44 CSS 3D effects, 4 WebGL scenes, 69 React Native components, 33 themes, shadcn Registry, CLI & MCP server npx aura-ui-mcp)",
    "End-to-end TypeScript & Rust delivery across Web (Next.js/React), Rust Kanban/CLI IDE (toolspaceDev), Mobile (React Native/Expo), and Back-end (Node.js/NestJS/Express/Supabase/PostgreSQL)",
    "Mobile-budgeted Three.js/WebGL engineering across 3D apps and showrooms (Valen Rush, FIPE 3D, Fitness 3D, 3D Studio) with accessible fallbacks and automated testing (Jest / Testing Library / Vitest)",
  ],
  skillCategories: [
    {
      label: "Front-end & UI",
      labelEn: "Front-end & UI",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS v4",
        "Vite",
        "Aura UI",
        "shadcn/ui",
        "Radix UI",
      ],
    },
    {
      label: "Back-end, Rust & Dados",
      labelEn: "Back-end, Rust & Data",
      items: [
        "Node.js",
        "NestJS",
        "Express",
        "Rust",
        "Socket.io",
        "Supabase",
        "PostgreSQL",
        "APIs REST & WebSocket",
      ],
    },
    {
      label: "Mobile & Web 3D",
      labelEn: "Mobile & 3D Web",
      items: [
        "React Native",
        "Expo",
        "Three.js",
        "React Three Fiber",
        "WebGL",
        "Canvas 2D",
        "Motion",
      ],
    },
    {
      label: "Arquitetura, Qualidade & Deploy",
      labelEn: "Architecture, Quality & Deploy",
      items: [
        "pnpm Workspaces (Monorepo)",
        "Jest",
        "Testing Library",
        "Vitest",
        "ESLint",
        "Cloudflare Pages",
        "Vercel",
        "Render",
        "Git & GitHub",
        "SEO Técnico & JSON-LD",
        "MCP (Model Context Protocol)",
        "IA Aplicada (Cursor, Claude, OpenAI, Gemini, Groq, OpenRouter)",
      ],
    },
  ],
  featuredProjectSlugs: [
    "toolspace",
    "aura-ui",
    "toolspace-dev",
    "valen-rush",
    "vidasim",
    "sintonia",
  ],
  portfolioProjectNote: {
    name: "Portfólio 3D & Estúdio WebGL (Código Aberto)",
    url: profile.site,
    repoUrl: profile.githubRepo,
    summaryPt:
      "Portfólio em Next.js 16 + React 19 + Three.js/R3F com exportação estática na Cloudflare Pages, cenas WebGL procedurais com orçamento mobile, 18 estudos de caso, SEO/GEO completo e suíte de testes automatizados em Jest.",
    summaryEn:
      "Open-source Next.js 16 + React 19 + Three.js/R3F portfolio statically exported to Cloudflare Pages, featuring procedural WebGL scenes with mobile performance budgets, 18 engineering case studies, technical SEO/GEO, and Jest automated tests.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Three.js",
      "Cloudflare Pages",
      "Jest",
    ],
  },
  trajectoryHighlights: [
    {
      period: "2026 — Atual",
      title:
        "Ecossistema Toolspace (22 subdomínios), Aura UI MCP, toolspaceDev (Rust) & Apps 3D",
      titleEn:
        "Toolspace Ecosystem (22 subdomains), Aura UI MCP, toolspaceDev (Rust) & 3D Apps",
      summary:
        "Expansão do Toolspace para 22 subdomínios HTTPS ativos e +400 ferramentas; publicação do Aura UI (154 comp. web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 comp. React Native, 33 temas, Registry shadcn, CLI e MCP npx aura-ui-mcp); lançamento da IDE em Rust toolspaceDev (Kanban + agentes CLI), Valen Rush (ARPG 3D), VidaSim (27 cenários 2D), Sintonia e 8 verticais (FIPE 3D, Fitness 3D, Medicina IA, ENEM, Residência, Crédito, Energia, MEI).",
      summaryEn:
        "Expanded Toolspace to 22 live HTTPS subdomains and 400+ tools; shipped Aura UI (154 web components, 44 CSS 3D effects, 4 WebGL scenes, 69 React Native components, 33 themes, shadcn Registry, CLI & MCP npx aura-ui-mcp); launched Rust Kanban/CLI IDE toolspaceDev, Valen Rush (3D ARPG), VidaSim (27 2D scenes), Sintonia, and 8 specialized verticals (FIPE 3D, Fitness 3D, Medicine AI, ENEM, Residency, Credit, Energy, MEI).",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Rust",
        "Supabase",
        "Expo",
        "Three.js",
        "pnpm",
        "MCP",
        "Jest",
      ],
    },
    {
      period: "2025",
      title: "Lançamento e Operação do Toolspace",
      titleEn: "Toolspace Launch & Production Operations",
      summary:
        "Concepção, arquitetura inicial e entrada em produção do portal Toolspace, estruturando catálogo temático, SEO técnico e evolução contínua de performance.",
      summaryEn:
        "Designed, architected, and launched Toolspace in production with thematic catalog architecture, technical SEO foundations, and continuous performance improvements.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    },
  ],
  experience: [],
  education: [],
  languages: [],
};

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
      "Sim. Além de sites institucionais, desenvolvo calculadoras de orçamento, simuladores, catálogos interativos e ferramentas online completas — aplicando na prática a experiência de construção do Toolspace, que reúne mais de 400 ferramentas em 22 subdomínios no ar.",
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
