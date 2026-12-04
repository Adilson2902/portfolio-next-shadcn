import type { FaqItem } from "./portfolio";

export type ServiceIconId =
  | "globe"
  | "box"
  | "calculator"
  | "panels"
  | "bot"
  | "smartphone"
  | "layers";

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceDetail {
  slug: string;
  number: string;
  badge: string;
  iconId: ServiceIconId;
  name: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  description: string;
  longDescription: string;
  accent: string;
  deliverables: string[];
  idealFor: string[];
  processSteps: ServiceProcessStep[];
  tags: string[];
  keywords: string[];
  relatedProjectSlugs: string[];
  relatedArticleSlugs: string[];
  faqs: FaqItem[];
  whatsappText: string;
  featured?: boolean;
}

export const services: ServiceDetail[] = [
  {
    slug: "criacao-de-sites-profissionais",
    number: "01",
    badge: "Presença & Google",
    iconId: "globe",
    name: "Sites & Landing Pages p/ Negócios",
    shortTitle: "Criação de Sites Profissionais",
    seoTitle:
      "Criação de Sites Profissionais e Landing Pages de Alta Conversão",
    metaDescription:
      "Desenvolvimento de sites comerciais e landing pages em Next.js preparados para ranquear no Google, carregar rápido no celular e gerar orçamentos no WhatsApp.",
    description:
      "Páginas profissionais planejadas para aparecer no Google, carregar rápido no celular e transformar visitas em pedidos de orçamento no WhatsApp.",
    longDescription:
      "Desenvolvo sites institucionais e landing pages sob medida com foco em posicionamento orgânico e conversão. Em vez de templates pesados difíceis de manter, você recebe código próprio em Next.js, hierarquia semântica para SEO, carregamento otimizado no 4G e botões de WhatsApp com mensagem pré-preenchida para qualificar cada contato.",
    accent: "#8b5cf6",
    deliverables: [
      "Arquitetura clara focada em contato e conversão",
      "Experiência rápida e legível em qualquer tela",
      "SEO técnico, JSON-LD e integração direta com WhatsApp",
    ],
    idealFor: [
      "Empresas e escritórios que dependem apenas de indicação e querem atrair clientes pelo Google",
      "Negócios locais que precisam de uma vitrine profissional com contato imediato no WhatsApp",
      "Empresas com site lento ou desatualizado que perde visitantes no celular",
    ],
    processSteps: [
      {
        step: "01",
        title: "Diagnóstico de oferta & palavras-chave",
        detail:
          "Mapeamento do que seu cliente pesquisa no Google e da proposta de valor principal.",
      },
      {
        step: "02",
        title: "Copy, layout e protótipo navegável",
        detail:
          "Estruturação das seções, prova visual e funil de contato antes da finalização.",
      },
      {
        step: "03",
        title: "Desenvolvimento em Next.js & SEO técnico",
        detail:
          "Código limpo, metadados, sitemap, schema JSON-LD e otimização mobile-first.",
      },
      {
        step: "04",
        title: "Publicação no domínio próprio",
        detail:
          "Deploy com HTTPS na Cloudflare Pages ou Vercel, validação final e entrega do código.",
      },
    ],
    tags: ["Google / SEO", "Mobile-first", "Alta conversão", "WhatsApp"],
    keywords: [
      "criação de sites profissionais",
      "landing page alta conversão",
      "site para empresas Next.js",
      "site com integração whatsapp",
      "SEO técnico para empresas",
    ],
    relatedProjectSlugs: ["estetico-masso", "veiculos-maceio", "aura-ui"],
    relatedArticleSlugs: [
      "site-profissional-que-gera-clientes-whatsapp",
      "quanto-custa-criar-site-profissional-2026",
      "nextjs-vs-wordpress-site-para-empresa-seo",
    ],
    faqs: [
      {
        question: "O site já vem otimizado para aparecer no Google?",
        answer:
          "Sim. Entregamos estrutura HTML semântica, títulos únicos, meta descriptions, URLs canônicas, sitemap XML, OpenGraph e dados estruturados em JSON-LD para facilitar a indexação.",
      },
      {
        question: "Posso editar textos e continuar expandindo o site depois?",
        answer:
          "Sim. O site é construído em código próprio modular (Next.js + TypeScript) sem aprisionamento em construtores proprietários, permitindo adicionar novas páginas, artigos ou calculadoras a qualquer momento.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Quero um Site ou Landing Page comercial para o meu negócio. Gostaria de solicitar um orçamento.",
  },
  {
    slug: "calculadoras-ferramentas-micro-saas",
    number: "02",
    badge: "Produtos & Leads",
    iconId: "calculator",
    name: "Ferramentas Online, Calculadoras & Micro-SaaS",
    shortTitle: "Calculadoras, Ferramentas & Micro-SaaS",
    seoTitle:
      "Criação de Calculadoras Online, Ferramentas & Micro-SaaS",
    metaDescription:
      "Desenvolvimento de calculadoras interativas, simuladores captadores de leads e micro-SaaS sob medida — com a experiência prática do Toolspace (+400 ferramentas no ar).",
    description:
      "Calculadoras interativas, simuladores e utilitários próprios para atrair visitantes e gerar leads — com a experiência do Toolspace (+400 ferramentas no ar).",
    longDescription:
      "Utilitários e calculadoras resolvem uma dúvida real do usuário na hora e conquistam buscas específicas no Google com muito menos concorrência do que páginas institucionais genéricas. Aplico a arquitetura validada do Toolspace para criar calculadoras de orçamento, simuladores para nichos ou produtos micro-SaaS prontos para evoluir com banco de dados e assinaturas.",
    accent: "#06b6d4",
    deliverables: [
      "Calculadoras e simuladores sob medida para seu nicho",
      "Páginas indexáveis para captar tráfego orgânico",
      "Estrutura preparada para evoluir em Micro-SaaS",
    ],
    idealFor: [
      "Prestadores de serviço que querem automatizar pré-orçamentos e qualificar leads no WhatsApp",
      "Empreendedores digitais que desejam lançar um hub de ferramentas ou micro-SaaS próprio",
      "Marcas de conteúdo e educação que buscam páginas interativas com alto tempo de permanência",
    ],
    processSteps: [
      {
        step: "01",
        title: "Modelagem da regra de cálculo",
        detail:
          "Definição das entradas, fórmulas, faixas de resultado e chamada para ação final.",
      },
      {
        step: "02",
        title: "Interface interativa mobile-first",
        detail:
          "Controles claros no toque e resposta instantânea na tela sem recarregar a página.",
      },
      {
        step: "03",
        title: "SEO programático & envio de resumo",
        detail:
          "Conteúdo explicativo indexável e opção de enviar o cálculo pronto para o WhatsApp.",
      },
      {
        step: "04",
        title: "Escala opcional com contas e banco",
        detail:
          "Integração com Supabase, histórico salvo e camada para planos pagos quando necessário.",
      },
    ],
    tags: ["Calculadoras", "Simuladores", "Micro-SaaS", "+400 no Toolspace"],
    keywords: [
      "criar calculadora online",
      "desenvolvimento micro-saas",
      "ferramentas online para atrair clientes",
      "simulador de orçamento para site",
      "plataforma de ferramentas Next.js",
    ],
    relatedProjectSlugs: ["toolspace", "auto-escola-manager"],
    relatedArticleSlugs: [
      "calculadoras-e-ferramentas-online-para-atrair-clientes",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
    faqs: [
      {
        question:
          "Como uma calculadora online ajuda a gerar clientes no WhatsApp?",
        answer:
          "O visitante preenche medidas, prazo ou tipo de serviço, vê uma estimativa na tela e envia os parâmetros já organizados em um clique para o seu WhatsApp, reduzindo perguntas repetitivas.",
      },
      {
        question:
          "Posso começar com uma ferramenta simples e depois transformar em SaaS pago?",
        answer:
          "Sim. Estruturamos o projeto com Next.js, TypeScript e base compatível com Supabase para adicionar autenticação, histórico e cobrança recorrente em etapas futuras.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Tenho interesse em criar uma ferramenta online, calculadora interativa ou Micro-SaaS. Podemos conversar sobre escopo e orçamento?",
  },
  {
    slug: "sistemas-web-agendamentos-catalogos",
    number: "03",
    badge: "Operação & Vendas",
    iconId: "panels",
    name: "Sistemas Web, Catálogos & Agendamentos",
    shortTitle: "Sistemas Web, Catálogos & Agendas",
    seoTitle:
      "Desenvolvimento de Sistemas Web, Catálogos & Agendas Online",
    metaDescription:
      "Criação de painéis administrativos, catálogos filtráveis com pedido no WhatsApp e sistemas de agendamento sob medida em React, Next.js e Supabase.",
    description:
      "Painéis administrativos, catálogos filtráveis, agendas online e áreas de clientes para organizar atendimentos, pedidos e rotinas em um só lugar.",
    longDescription:
      "Quando planilhas e conversas soltas começam a travar o atendimento, um sistema web sob medida centraliza cadastros, disponibilidade de horários, catálogos com filtros e painéis de equipe. Construo interfaces claras com banco de dados seguro e fluxo direto para o cliente final.",
    accent: "#10b981",
    deliverables: [
      "Catálogos com busca, filtros e pedido no WhatsApp",
      "Agendas online para serviços, horários e equipes",
      "Painéis de gestão com banco de dados seguro",
    ],
    idealFor: [
      "Clínicas, estúdios e prestadores com agenda recorrente de atendimentos",
      "Lojas, revendas e distribuidores que precisam de catálogo filtrável com pedido rápido",
      "Equipes administrativas que desejam substituir controles manuais por painel web",
    ],
    processSteps: [
      {
        step: "01",
        title: "Mapeamento dos fluxos e perfis",
        detail:
          "Levantamento de telas de cliente, equipe administrativa e regras de negócio.",
      },
      {
        step: "02",
        title: "Modelagem de banco e segurança",
        detail:
          "Estruturação de tabelas, autenticação e políticas de acesso no Supabase/PostgreSQL.",
      },
      {
        step: "03",
        title: "Painel, filtros e experiência em tempo real",
        detail:
          "Interfaces rápidas em React/TypeScript com validação e resposta clara em cada ação.",
      },
      {
        step: "04",
        title: "Testes, deploy e acompanhamento",
        detail:
          "Cobertura automatizada dos fluxos principais e publicação segura em produção.",
      },
    ],
    tags: ["Painéis web", "Catálogos", "Agendamentos", "Áreas de cliente"],
    keywords: [
      "sistema web sob medida",
      "catálogo digital com pedido whatsapp",
      "sistema de agendamento online",
      "painel administrativo React Next.js",
    ],
    relatedProjectSlugs: [
      "auto-escola-manager",
      "veiculos-maceio",
      "estetico-masso",
      "sintonia",
    ],
    relatedArticleSlugs: [
      "quanto-custa-criar-site-profissional-2026",
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
    ],
    faqs: [
      {
        question: "A equipe consegue gerenciar itens, preços e horários sozinha?",
        answer:
          "Sim. Os sistemas incluem área administrativa protegida por login para cadastrar, editar e organizar serviços, produtos ou agendas sem precisar mexer em código.",
      },
      {
        question: "É possível integrar o sistema ao WhatsApp ou a APIs externas?",
        answer:
          "Sim. Tanto pedidos vindos de catálogos quanto confirmações e integrações por API podem ser conectados conforme a necessidade da operação.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Preciso de um sistema web, catálogo filtrável ou agenda online para minha empresa. Gostaria de solicitar um orçamento.",
  },
  {
    slug: "automacoes-assistentes-ia",
    number: "04",
    badge: "IA Aplicada",
    iconId: "bot",
    name: "Automações & Assistentes com IA",
    shortTitle: "Automações & Assistentes com IA",
    seoTitle:
      "Automações & Assistentes com IA para Sites e Sistemas",
    metaDescription:
      "Integre assistentes com Google Gemini, Claude, ChatGPT, Groq e OpenRouter para triagem de leads, atendimento contextual e fluxos inteligentes.",
    description:
      "Atendimento inteligente, triagem inicial de interessados e fluxos conectados a Google Gemini e APIs de LLMs integrados ao seu site ou produto.",
    longDescription:
      "Integro modelos de linguagem ao seu site, ferramenta ou sistema com propósito claro: responder dúvidas com base nos seus serviços, qualificar pedidos antes do atendimento humano e automatizar análises ou resumos dentro do produto — sempre com controle de contexto, segurança de chaves e custo previsível.",
    accent: "#ec4899",
    deliverables: [
      "Assistentes orientados ao contexto dos seus serviços",
      "Triagem automática antes do atendimento humano",
      "Integrações com Google Gemini, Groq e OpenRouter",
    ],
    idealFor: [
      "Empresas que recebem muitas dúvidas repetitivas antes de fechar orçamento",
      "Produtos digitais e hubs educacionais que desejam assistentes contextuais integrados",
      "Sistemas internos que precisam resumir, classificar ou extrair dados com LLMs",
    ],
    processSteps: [
      {
        step: "01",
        title: "Definição do escopo e base de conhecimento",
        detail:
          "Mapeamento das perguntas frequentes, regras de atendimento e limites do assistente.",
      },
      {
        step: "02",
        title: "Escolha do provedor e engenharia de prompt",
        detail:
          "Configuração de Google Gemini, OpenAI, Claude, Groq ou OpenRouter conforme latência e uso.",
      },
      {
        step: "03",
        title: "Integração na interface & passagem para humano",
        detail:
          "Chat ou fluxo embutido no site com resumo enviado direto ao WhatsApp ou painel.",
      },
      {
        step: "04",
        title: "Testes de borda e proteção de API",
        detail:
          "Validação de respostas, limites de uso e proteção das credenciais no backend.",
      },
    ],
    tags: ["Google Gemini", "LLMs", "Triagem", "Automação"],
    keywords: [
      "assistente com ia para site",
      "integração google gemini next.js",
      "automação atendimento ia",
      "chatbot inteligente para empresas",
    ],
    relatedProjectSlugs: ["toolspace", "sintonia"],
    relatedArticleSlugs: [
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
      "seo-e-geo-aparecer-google-chatgpt-perplexity",
    ],
    faqs: [
      {
        question: "Qual modelo de IA é usado nas integrações?",
        answer:
          "A escolha depende da tarefa e do custo desejado: integramos Google Gemini, OpenAI, Claude, Groq ou OpenRouter via API segura, sem expor chaves no navegador.",
      },
      {
        question: "O assistente pode direcionar o cliente para o meu WhatsApp?",
        answer:
          "Sim. O assistente faz a triagem inicial das informações (tipo de serviço, prazo, dúvidas) e entrega o link do WhatsApp com o resumo pronto para sua equipe assumir.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Gostaria de integrar um assistente ou automação com IA no meu site ou sistema. Vamos alinhar um orçamento?",
  },
  {
    slug: "aplicativos-mobile-react-native",
    number: "05",
    badge: "Android & iOS",
    iconId: "smartphone",
    name: "Aplicativos Mobile (Android & iOS)",
    shortTitle: "Aplicativos Mobile (React Native & Expo)",
    seoTitle:
      "Desenvolvimento de Aplicativos Mobile Android & iOS (React Native & Expo)",
    metaDescription:
      "Criação de aplicativos mobile em React Native e Expo para Android e iOS integrados ao seu site, painel administrativo e banco de dados.",
    description:
      "Aplicativos com React Native e Expo desenhados para o uso diário no celular e conectados à mesma base de dados do seu site ou painel web.",
    longDescription:
      "Desenvolvo aplicativos móveis com base única em React Native e Expo, reduzindo retrabalho entre Android e iOS e mantendo os dados sincronizados com a plataforma web — como aplicado na operação do Toolspace e nos projetos web/mobile do portfólio.",
    accent: "#38bdf8",
    deliverables: [
      "Aplicativo Android e iOS em base única com Expo",
      "Sincronização em tempo real com APIs e painel web",
      "Navegação fluida pensada para gestos e uso móvel",
    ],
    idealFor: [
      "Produtos digitais que já possuem plataforma web e precisam de app dedicado no celular",
      "Empresas de serviços e catálogos que querem presença direta no aparelho dos clientes",
      "Operações de campo que dependem de acesso rápido pelo smartphone",
    ],
    processSteps: [
      {
        step: "01",
        title: "Jornada mobile & requisitos de loja",
        detail:
          "Definição das telas essenciais, uso offline/online e integração com APIs existentes.",
      },
      {
        step: "02",
        title: "Desenvolvimento em React Native + Expo",
        detail:
          "Construção com TypeScript, navegação nativa e componentes responsivos.",
      },
      {
        step: "03",
        title: "Integração com backend e autenticação",
        detail:
          "Conexão segura com Supabase, NestJS ou APIs REST/WebSocket da operação web.",
      },
      {
        step: "04",
        title: "Empacotamento e publicação",
        detail:
          "Preparação de builds, ícones, testes em dispositivos reais e envio para publicação.",
      },
    ],
    tags: ["React Native", "Expo", "Android & iOS", "Conectado à web"],
    keywords: [
      "desenvolvedor React Native Expo",
      "criar aplicativo Android iOS",
      "app conectado com site Next.js",
      "desenvolvimento mobile Brasil",
    ],
    relatedProjectSlugs: [
      "toolspace",
      "veiculos-maceio",
      "estetico-masso",
      "sites-para-casamento",
    ],
    relatedArticleSlugs: [
      "desenvolvimento-acelerado-ia-cursor-claude-gpt",
      "quanto-custa-criar-site-profissional-2026",
    ],
    faqs: [
      {
        question: "O mesmo aplicativo funciona em Android e iOS?",
        answer:
          "Sim. Utilizamos React Native com Expo para manter uma base de código única em TypeScript capaz de gerar builds para Android e iOS.",
      },
      {
        question: "O app pode compartilhar o mesmo banco de dados do meu site?",
        answer:
          "Sim. Quando estruturamos web e mobile sobre a mesma API ou Supabase, cadastros, catálogos e agendamentos ficam sincronizados.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Quero desenvolver um aplicativo mobile em React Native / Expo conectado à web. Gostaria de pedir um orçamento.",
  },
  {
    slug: "modelos-prontos-personalizaveis",
    number: "06",
    badge: "Lançamento Ágil",
    iconId: "layers",
    name: "Modelos Prontos Personalizáveis",
    shortTitle: "Modelos Prontos Personalizáveis",
    seoTitle:
      "Modelos Prontos Personalizáveis para Clínicas, Veículos, Cursos & Eventos",
    metaDescription:
      "Estruturas digitais validadas para clínicas de estética, portais de veículos, autoescolas e eventos, personalizadas com sua marca e domínio.",
    description:
      "Estruturas testadas para clínicas e estética, veículos, cursos/autoescolas e eventos, adaptadas à identidade visual, textos e ofertas da sua marca.",
    longDescription:
      "Se você busca um lançamento mais ágil em segmentos já validados, partimos de arquiteturas prontas para clínicas e estúdios, revendas automotivas, autoescolas/cursos ou páginas de eventos — personalizando identidade visual, textos, catálogo, domínio próprio e funil no WhatsApp.",
    accent: "#f59e0b",
    deliverables: [
      "Base funcional adaptada rapidamente ao seu segmento",
      "Identidade visual, cores, domínio e catálogo próprios",
      "Formatos para clínicas, veículos, cursos e eventos",
    ],
    idealFor: [
      "Clínicas de estética, massoterapia e estúdios que precisam de vitrine e agenda",
      "Revendas multimarcas e portais regionais de veículos",
      "Autoescolas, cursos técnicos e assessorias de eventos",
    ],
    processSteps: [
      {
        step: "01",
        title: "Escolha da base & briefing da marca",
        detail:
          "Seleção do modelo mais próximo do seu nicho e coleta de logotipo, cores e serviços.",
      },
      {
        step: "02",
        title: "Personalização visual e de conteúdo",
        detail:
          "Adaptação do layout, textos comerciais, catálogo/agenda e links de WhatsApp.",
      },
      {
        step: "03",
        title: "Ajustes de SEO local e responsividade",
        detail:
          "Configuração de metadados, cidade/região de atuação e testes no celular.",
      },
      {
        step: "04",
        title: "Ativação no domínio oficial",
        detail:
          "Publicação rápida em produção com SSL e orientação para evolução futura.",
      },
    ],
    tags: ["Clínicas & Estética", "Veículos", "Cursos", "Eventos"],
    keywords: [
      "site pronto para clínica de estética",
      "modelo de site para loja de veículos",
      "sistema pronto para autoescola",
      "site para eventos personalizável",
    ],
    relatedProjectSlugs: [
      "estetico-masso",
      "veiculos-maceio",
      "auto-escola-manager",
      "sites-para-casamento",
    ],
    relatedArticleSlugs: [
      "quanto-custa-criar-site-profissional-2026",
      "site-profissional-que-gera-clientes-whatsapp",
    ],
    faqs: [
      {
        question: "O modelo fica com a cara da minha empresa?",
        answer:
          "Sim. Personalizamos paleta de cores, tipografia, logotipo, fotos, textos, categorias de serviço e domínio próprio — mantendo o código pronto para futuras customizações.",
      },
      {
        question: "Posso expandir um modelo pronto com novos recursos depois?",
        answer:
          "Sim. Como a base usa React, Next.js e TypeScript, você pode adicionar calculadora, painel administrativo ou aplicativo mobile conforme o negócio crescer.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Quero conhecer os modelos prontos personalizáveis para adaptar à minha marca. Como funciona o orçamento?",
  },
  {
    slug: "sites-3d-interativos-threejs",
    number: "07",
    badge: "Especialidade Web 3D & WebGL",
    iconId: "box",
    name: "Sites & Portfólios 3D Interativos (Three.js & WebGL)",
    shortTitle: "Sites & Interfaces 3D Interativas",
    seoTitle:
      "Criação de Sites 3D Interativos com Three.js, WebGL & Next.js",
    metaDescription:
      "Desenvolvimento de sites 3D interativos, showrooms WebGL e experiências com Three.js e React Three Fiber sem travar no celular e com SEO completo.",
    description:
      "Experiências web em 3D real com Three.js, WebGL, iluminação de estúdio e interatividade por rolagem e toque — otimizadas para manter SEO e fluidez no celular.",
    longDescription:
      "Um site 3D bem projetado diferencia sua marca nos primeiros segundos sem sacrificar a velocidade no celular nem a leitura pelo Google. Construo cenas interativas em Three.js e React Three Fiber com carregamento progressivo (idle-mount), pausa automática fora da tela, fallback gracioso e HTML semântico completo para SEO e buscadores de IA.",
    accent: "#22d3ee",
    deliverables: [
      "Cenas 3D interativas (rotação 360°, raio-X, vistas explodidas e rolagem)",
      "Otimização WebGL para mobile (idle-mount, DPR adaptativo e IntersectionObserver)",
      "SEO técnico independente do canvas: HTML semântico, JSON-LD e alta legibilidade",
    ],
    idealFor: [
      "Marcas, produtos digitais e SaaS que querem apresentação memorável e autoridade visual",
      "Portfólios, lançamentos e vitrines interativas de produtos ou arquitetura",
      "Empresas que desejam demonstrar tecnologia, design e diferencial competitivo imediato",
    ],
    processSteps: [
      {
        step: "01",
        title: "Direção visual & roteiro de câmera 3D",
        detail:
          "Definição dos objetos 3D, paleta de iluminação, interação por scroll/arraste e fallback.",
      },
      {
        step: "02",
        title: "Cena WebGL em Three.js / React Three Fiber",
        detail:
          "Modelagem procedural ou otimização de geometrias, materiais PBR e luzes dinâmicas.",
      },
      {
        step: "03",
        title: "Orçamento de performance mobile & acessibilidade",
        detail:
          "Carregamento dinâmico sem SSR, respeito a prefers-reduced-motion e pausa fora de vista.",
      },
      {
        step: "04",
        title: "SEO técnico & publicação em edge CDN",
        detail:
          "Conteúdo HTML completo indexável, metadados OpenGraph e deploy rápido.",
      },
    ],
    tags: ["Three.js", "WebGL", "React Three Fiber", "SEO + Mobile"],
    keywords: [
      "criação de site 3d",
      "desenvolvedor Three.js Brasil",
      "site interativo WebGL Next.js",
      "portfólio 3d interativo",
      "interfaces 3D React Three Fiber",
    ],
    relatedProjectSlugs: ["aura-ui", "toolspace", "sintonia"],
    relatedArticleSlugs: [
      "portfolio-e-sites-3d-threejs-nextjs-boas-praticas",
      "interfaces-3d-nextjs-rapidas-no-celular",
    ],
    faqs: [
      {
        question: "Um site com 3D trava no celular ou prejudica o SEO no Google?",
        answer:
          "Não quando é bem arquitetado. Todo o conteúdo de texto, headings e JSON-LD fica em HTML semântico, enquanto o WebGL carrega sob demanda após a pintura inicial, reduz partículas e DPR em smartphones e pausa fora da viewport.",
      },
      {
        question: "O visitante pode interagir com os elementos 3D?",
        answer:
          "Sim. Como no Estúdio 3D deste portfólio, podemos incluir rotação por arraste 360°, controle de zoom, modo raio-X, vista explodida de camadas e reação suave à rolagem da página.",
      },
    ],
    whatsappText:
      "Olá, Adilson! Vi seu Estúdio 3D e quero conversar sobre criar um site ou experiência 3D interativa com Three.js para o meu projeto.",
    featured: true,
  },
];

export const featured3DService: ServiceDetail =
  services.find((service) => service.featured) ?? services[services.length - 1];

export const homeCoreServices: ServiceDetail[] = services.filter(
  (service) => !service.featured,
);

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((service) => service.slug === slug);
}
