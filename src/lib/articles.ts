import type { FaqItem } from "./portfolio";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  accent: string;
  keywords: string[];
  stack: string[];
  takeaway: string;
  sections: ArticleSection[];
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
  relatedProjectSlugs: string[];
  whatsappPrompt: string;
}

export const articles: Article[] = [
  {
    slug: "site-profissional-que-gera-clientes-whatsapp",
    title:
      "O que um site profissional precisa ter para aparecer no Google e gerar orçamentos no WhatsApp",
    seoTitle:
      "Site Profissional para Empresas: Como Aparecer no Google e Gerar Orçamentos no WhatsApp",
    description:
      "Guia prático de arquitetura, SEO técnico, velocidade no celular e jornada de conversão para transformar visitantes em conversas qualificadas no WhatsApp.",
    category: "SEO & Conversão",
    publishedAt: "2026-11-12",
    updatedAt: "2026-11-29",
    readTime: "6 min",
    accent: "#8b5cf6",
    keywords: [
      "criação de sites profissionais",
      "site para gerar clientes",
      "landing page whatsapp",
      "SEO técnico Next.js",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    takeaway:
      "Um site que vende não é apenas um cartão de visitas bonito: ele responde à busca do cliente no Google, carrega rápido no 4G e oferece um caminho claro para o orçamento no WhatsApp com contexto já preenchido.",
    whatsappPrompt:
      "Olá, Adilson! Li seu artigo sobre sites profissionais que geram clientes no Google e WhatsApp e quero conversar sobre um site para meu negócio.",
    relatedServiceSlugs: [
      "criacao-de-sites-profissionais",
      "modelos-prontos-personalizaveis",
    ],
    relatedProjectSlugs: ["estetico-masso", "veiculos-maceio"],
    faqs: [
      {
        question: "Quantas páginas um site comercial precisa ter para começar bem?",
        answer:
          "Além da página inicial clara, ter páginas dedicadas para cada serviço principal, estudos de caso e respostas às dúvidas reais do cliente ajuda o Google a entender e ranquear cada intenção de busca separadamente.",
      },
      {
        question: "Por que usar links contextuais no WhatsApp em vez de um botão genérico?",
        answer:
          "Quando a mensagem já chega preenchida com o serviço ou projeto de interesse, você economiza tempo na triagem e o visitante sente menos atrito para iniciar a conversa.",
      },
    ],
    sections: [
      {
        heading: "1. Clareza imediata nos primeiros 5 segundos",
        paragraphs: [
          "Quando um empresário ou consumidor acessa um site vindo do Google, ele decide muito rápido se está no lugar certo. O título principal precisa dizer o que você resolve, para quem é e qual é o próximo passo — sem jargões vazios.",
          "Separar a proposta de valor, mostrar projetos ou entregas reais e posicionar o botão de WhatsApp logo na primeira dobra elimina atritos comuns em sites institucionais lentos.",
        ],
        bullets: [
          "Título objetivo orientado ao problema real do cliente",
          "Prova visual com projetos navegáveis ou demonstrações claras",
          "CTA de WhatsApp com mensagem pré-preenchida por serviço",
        ],
      },
      {
        heading: "2. SEO técnico e leitura por motores de IA",
        paragraphs: [
          "Aparecer apenas por indicação limita o crescimento. Um site moderno precisa combinar HTML semântico, metadados completos (título, descrição, canonical, OpenGraph), sitemap atualizado e dados estruturados em JSON-LD.",
          "Além da busca tradicional no Google, motores e assistentes baseados em IA — como ChatGPT, Claude e Perplexity — leem arquivos estruturados e FAQs objetivas para recomendar prestadores e soluções confiáveis.",
        ],
        bullets: [
          "Metadados únicos por página e URLs limpas com canonical consistente",
          "Schema JSON-LD (ProfessionalService, Person, Service, FAQPage)",
          "Arquivos /llms.txt e /llms-full.txt organizados com serviços e canais",
        ],
      },
      {
        heading: "3. Experiência leve no celular antes de qualquer efeito",
        paragraphs: [
          "A maior parte do tráfego comercial chega pelo smartphone. Efeitos visuais em 3D e animações elevam a percepção de valor da marca, mas só funcionam a seu favor quando respeitam a bateria e a tela de quem está no 4G.",
          "Construir sobre Next.js com exportação estática em edge CDN, otimização de imagens e carregamento progressivo garante visual marcante sem sacrificar velocidade.",
        ],
      },
    ],
  },
  {
    slug: "calculadoras-e-ferramentas-online-para-atrair-clientes",
    title:
      "Como calculadoras interativas e ferramentas gratuitas atraem clientes todos os dias pelo Google",
    seoTitle:
      "Calculadoras Online e Micro-SaaS: Como Ferramentas Gratuitas Atraem Leads Orgânicos",
    description:
      "Entenda por que utilitários online e calculadoras de nicho posicionam melhor no Google, qualificam interessados e criam oportunidades de renda extra e SaaS.",
    category: "Ferramentas & Renda Extra",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-29",
    readTime: "7 min",
    accent: "#06b6d4",
    keywords: [
      "calculadora online para site",
      "ferramentas online para atrair clientes",
      "criar micro-saas",
      "toolspace",
    ],
    stack: ["Next.js", "React", "Supabase", "TypeScript"],
    takeaway:
      "Ferramentas práticas resolvem uma dúvida imediata do usuário, geram compartilhamento orgânico e abrem uma ponte natural para contratar um serviço completo ou assinar um plano Pro.",
    whatsappPrompt:
      "Olá, Adilson! Li seu artigo sobre calculadoras interativas e Micro-SaaS e quero conversar sobre criar uma ferramenta para meu negócio ou projeto próprio.",
    relatedServiceSlugs: [
      "calculadoras-ferramentas-micro-saas",
      "criacao-de-sites-profissionais",
    ],
    relatedProjectSlugs: ["toolspace", "auto-escola-manager"],
    faqs: [
      {
        question: "Qual tipo de empresa se beneficia de uma calculadora no site?",
        answer:
          "Qualquer negócio onde o cliente queira estimar preço, tamanho, prazo, economia ou compatibilidade antes de pedir atendimento — como construção, clínicas, energia solar, logística, finanças ou tecnologia.",
      },
      {
        question: "Ferramentas gratuitas ajudam mesmo no SEO do portfólio ou da empresa?",
        answer:
          "Sim. Elas atendem buscas com intenção prática, aumentam o tempo de permanência na página e recebem links naturais de quem compartilha a utilidade.",
      },
    ],
    sections: [
      {
        heading: "1. Por que ferramentas ranqueiam e retêm mais que páginas estáticas",
        paragraphs: [
          "Enquanto milhares de sites publicam apenas páginas genéricas dizendo 'fazemos orçamento', uma calculadora de orçamento, simulador de prazo ou utilitário específico entrega utilidade instantânea na tela.",
          "Na operação do Toolspace — que reúne mais de 400 ferramentas online gratuitas organizadas por temas e hubs dedicados — fica evidente como páginas específicas para cada necessidade captam buscas altamente intencionais.",
        ],
        bullets: [
          "O visitante interage ativamente em vez de fechar a aba em 10 segundos",
          "Cada utilitário atende uma palavra-chave exata buscada no Google",
          "O resultado calculado pode ser enviado direto para o WhatsApp como pré-briefing",
        ],
      },
      {
        heading: "2. Do captador de leads ao Micro-SaaS com renda recorrente",
        paragraphs: [
          "Para empresas locais e prestadores de serviço, uma calculadora funciona como filtro inteligente de leads. Já para criadores e empreendedores digitais, um conjunto focado de ferramentas pode virar um ativo próprio monetizado com planos, recursos premium ou patrocínios.",
          "Com Next.js, TypeScript e Supabase, é possível lançar a primeira versão enxuta com páginas indexáveis e evoluir gradualmente para contas de usuário, histórico salvo e cobrança.",
        ],
      },
    ],
  },
  {
    slug: "desenvolvimento-acelerado-ia-cursor-claude-gpt",
    title:
      "Engenharia assistida por IA (Cursor, Claude e GPT): como entregar sites e sistemas mais rápido com qualidade real",
    seoTitle:
      "Desenvolvimento Rápido com Cursor, Claude e ChatGPT: Velocidade Sem Perder Qualidade",
    description:
      "Como o uso estruturado de Cursor, Claude, ChatGPT e Google Gemini acelera protótipos, refatorações, testes e SEO — mantendo arquitetura limpa e código próprio.",
    category: "IA & Velocidade",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-29",
    readTime: "6 min",
    accent: "#ec4899",
    keywords: [
      "desenvolvimento com cursor",
      "claude e chatgpt programação",
      "entrega rápida de site",
      "engenharia assistida por IA",
    ],
    stack: ["Cursor", "Claude", "ChatGPT / OpenAI", "Google Gemini"],
    takeaway:
      "IA não substitui critério de engenharia: quando combinada a um design system próprio e testes automatizados, ela reduz drasticamente o tempo até o lançamento mantendo qualidade de produção.",
    whatsappPrompt:
      "Olá, Adilson! Vi seu artigo sobre engenharia rápida com Cursor, Claude e GPT e quero acelerar o lançamento do meu projeto.",
    relatedServiceSlugs: [
      "automacoes-assistentes-ia",
      "sistemas-web-agendamentos-catalogos",
    ],
    relatedProjectSlugs: ["aura-ui", "toolspace", "sintonia"],
    faqs: [
      {
        question: "Usar IA no desenvolvimento gera código difícil de manter?",
        answer:
          "Somente quando não há revisão nem padrões. Trabalhando com TypeScript estrito, lint, testes unitários em Jest e um design system estruturado, o código final permanece limpo, legível e modular.",
      },
      {
        question: "Onde a IA acelera mais um projeto comercial?",
        answer:
          "Na exploração rápida de protótipos, estruturação de dados de SEO, criação de variações responsivas, escrita de testes automatizados e validação de casos de borda.",
      },
    ],
    sections: [
      {
        heading: "1. Onde os construtores lentos travam e onde a IA bem guiada brilha",
        paragraphs: [
          "Muita gente confunde agilidade com usar templates genéricos pesados ou gerar código solto sem revisão. O resultado costuma ser um site difícil de personalizar, lento no celular e fraco no Google.",
          "No fluxo profissional com Cursor, Claude, ChatGPT e Google Gemini, a velocidade vem de automatizar tarefas repetitivas — estruturação inicial, tipagem TypeScript, geração de variações responsivas e casos de teste — mantendo a arquitetura sob controle humano.",
        ],
        bullets: [
          "Escopo e protótipo navegável definidos em menos etapas",
          "Reaproveitamento de componentes 3D testados do Aura UI",
          "Revisão de acessibilidade, lint e suítes Jest antes de publicar",
        ],
      },
      {
        heading: "2. Código próprio que continua fácil de evoluir depois da entrega",
        paragraphs: [
          "Ao finalizar com TypeScript estrito, testes unitários e deploy contínuo na edge, o projeto não vira uma caixa-preta. Novas páginas, calculadoras, integrações com APIs de LLM ou um app mobile em Expo encaixam na mesma base.",
        ],
      },
    ],
  },
  {
    slug: "interfaces-3d-nextjs-rapidas-no-celular",
    title:
      "Interfaces 3D na web moderna: como unir impacto visual com carregamento rápido no celular",
    seoTitle:
      "Web 3D com Three.js e Next.js Sem Travar no Celular: Boas Práticas Reais",
    description:
      "Técnicas práticas para usar Three.js, React Three Fiber e cards 3D com carregamento progressivo, idle-mount e economia de GPU em smartphones.",
    category: "3D & Performance",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-29",
    readTime: "5 min",
    accent: "#22d3ee",
    keywords: [
      "three.js next.js performance",
      "site 3d rápido no celular",
      "react three fiber mobile",
      "interface 3d moderna",
    ],
    stack: ["Three.js", "WebGL", "Next.js", "Motion"],
    takeaway:
      "Um site memorável impressiona pelo 3D no primeiro contato, mas conquista pelo carregamento instantâneo no celular graças ao carregamento adiado do WebGL e animações leves na GPU.",
    whatsappPrompt:
      "Olá, Adilson! Li seu artigo sobre interfaces 3D leves no celular e quero conversar sobre um projeto com visual marcante e alta velocidade.",
    relatedServiceSlugs: [
      "sites-3d-interativos-threejs",
      "criacao-de-sites-profissionais",
    ],
    relatedProjectSlugs: ["aura-ui", "toolspace"],
    faqs: [
      {
        question: "O que acontece se o visitante estiver com economia de dados ou movimento reduzido?",
        answer:
          "Verificamos prefers-reduced-motion e Save-Data antes de montar o canvas WebGL, exibindo uma interface limpa em 2D/3D CSS sem consumo desnecessário de GPU ou rede.",
      },
      {
        question: "Quantos contextos WebGL uma página deve ter ao mesmo tempo?",
        answer:
          "O ideal é manter um único cenário de fundo e, no máximo, um palco interativo pausado fora da tela com IntersectionObserver, evitando estourar o limite de contextos do navegador.",
      },
    ],
    sections: [
      {
        heading: "1. Prioridade absoluta para conteúdo e CTA na primeira pintura",
        paragraphs: [
          "O visitante no celular precisa ler o título, entender o serviço e ver o botão de contato antes mesmo de o canvas WebGL inicializar. Por isso, carregar cenas Three.js via importação dinâmica fora do SSR e aguardar o momento ocioso (requestIdleCallback) evita travar a thread principal.",
        ],
        bullets: [
          "Importação dinâmica client-only sem bloquear a hidratação inicial",
          "Respeito automático a prefers-reduced-motion e economia de dados (Save-Data)",
          "Pausa do loop 3D via IntersectionObserver quando o palco sai da tela",
        ],
      },
      {
        heading: "2. Substituindo filtros pesados por profundidade inteligente",
        paragraphs: [
          "Múltiplos elementos com desfoque de fundo e sombras animadas simultâneas derrubam a fluidez em aparelhos intermediários. Combinar perspectiva CSS pura (translateZ e transform3d), redução de partículas no modo compacto e content-visibility nas seções inferiores mantém o visual premium e a rolagem leve.",
        ],
      },
    ],
  },
  {
    slug: "quanto-custa-criar-site-profissional-2026",
    title:
      "Quanto custa criar um site profissional em 2026? O que define o investimento de landing pages a sistemas sob medida",
    seoTitle:
      "Quanto Custa Criar um Site Profissional em 2026: Guia de Escopo e Investimento",
    description:
      "Entenda os fatores reais que definem o orçamento de uma landing page, site institucional, calculadora interativa ou sistema web — sem surpresas depois do lançamento.",
    category: "Estratégia & Custos",
    publishedAt: "2026-11-22",
    updatedAt: "2026-11-29",
    readTime: "7 min",
    accent: "#a855f7",
    keywords: [
      "quanto custa criar um site profissional",
      "orçamento site empresarial 2026",
      "preço landing page e sistema web",
      "investimento site Next.js",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Cloudflare Pages"],
    takeaway:
      "O valor de um site depende da complexidade do que ele resolve: uma landing page comercial tem escopo enxuto, enquanto calculadoras de leads, áreas de login, painéis e recursos 3D sob medida exigem camadas adicionais de engenharia.",
    whatsappPrompt:
      "Olá, Adilson! Li seu guia sobre quanto custa criar um site profissional e quero receber uma proposta transparente para o meu escopo.",
    relatedServiceSlugs: [
      "criacao-de-sites-profissionais",
      "modelos-prontos-personalizaveis",
      "sistemas-web-agendamentos-catalogos",
    ],
    relatedProjectSlugs: ["estetico-masso", "auto-escola-manager"],
    faqs: [
      {
        question: "Além do desenvolvimento, quais custos recorrentes existem?",
        answer:
          "Em geral apenas o registro anual do domínio (como .com.br) e, caso o projeto tenha banco de dados ou APIs com alto volume, a hospedagem/serviço correspondente. Sites estáticos modernos rodam com custo de infraestrutura muito baixo em Cloudflare Pages ou Vercel.",
      },
      {
        question: "Vale mais a pena começar com um modelo pronto personalizável ou sob medida?",
        answer:
          "Se seu segmento já se encaixa em um modelo validado (clínicas, veículos, cursos ou eventos), adaptar reduz prazo e investimento inicial. Para fluxos únicos ou marca diferenciada em 3D, o projeto sob medida traz maior aderência.",
      },
    ],
    sections: [
      {
        heading: "1. Quatro faixas reais de complexidade em projetos web",
        paragraphs: [
          "Perguntar 'quanto custa um site?' sem definir o escopo é parecido com perguntar quanto custa um imóvel sem dizer a metragem. Na prática, os projetos se dividem em camadas bem claras de engenharia, design e integrações.",
          "Antes de fechar qualquer proposta, vale identificar exatamente em qual nível sua operação está hoje — e o que pode ser deixado para uma fase dois.",
        ],
        bullets: [
          "Landing Page Comercial: foco em uma oferta principal, SEO inicial e funil direto para WhatsApp",
          "Site Multi-Páginas & Blog SEO: páginas individuais por serviço, casos e artigos para atrair buscas orgânicas",
          "Ferramenta Interativa ou Catálogo: calculadoras de orçamento, simuladores ou vitrines filtráveis",
          "Sistema Web / App Mobile: autenticação de usuários, painel administrativo, banco de dados e sincronização",
        ],
      },
      {
        heading: "2. O custo oculto de templates baratos e construtores lentos",
        paragraphs: [
          "Muitas empresas economizam no primeiro orçamento escolhendo um tema pesado cheio de plugins, mas pagam a conta depois com carregamento lento no celular, anúncios que convertem pouco e dependência técnica para qualquer alteração simples.",
          "Construir sobre código próprio em React e Next.js significa ter liberdade para evoluir páginas de SEO, adicionar uma calculadora ou integrar IA sem refazer tudo do zero.",
        ],
      },
      {
        heading: "3. Como pedir um orçamento claro antes de começar",
        paragraphs: [
          "Leve três definições objetivas para a primeira conversa: qual ação o visitante deve tomar no site (chamar no WhatsApp, agendar ou simular), quais páginas ou integrações são indispensáveis no lançamento e se você já possui logotipo, textos ou domínio.",
        ],
      },
    ],
  },
  {
    slug: "portfolio-e-sites-3d-threejs-nextjs-boas-praticas",
    title:
      "Portfólio e sites 3D com Three.js no Next.js: quando usar, como arquitetar e como manter o SEO forte",
    seoTitle:
      "Sites e Portfólios 3D com Three.js e Next.js: Arquitetura, UX e SEO Técnico",
    description:
      "Como projetar experiências WebGL 3D memoráveis em Next.js usando canvas único coreografado por scroll, palco interativo e HTML 100% indexável.",
    category: "3D & Performance",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-29",
    readTime: "7 min",
    accent: "#38bdf8",
    keywords: [
      "portfólio 3d Three.js",
      "site 3d com Next.js",
      "WebGL e SEO técnico",
      "React Three Fiber arquitetura",
    ],
    stack: ["Three.js", "WebGL", "Next.js", "Aura UI"],
    takeaway:
      "O segredo de um site 3D profissional é separar responsabilidades: o WebGL entrega profundidade e interatividade, enquanto todo texto, link, metadata e schema permanecem em HTML semântico para Google e IAs.",
    whatsappPrompt:
      "Olá, Adilson! Vi como você arquitetou o portfólio em 3D com Three.js e quero conversar sobre um projeto interativo para minha marca.",
    relatedServiceSlugs: [
      "sites-3d-interativos-threejs",
      "criacao-de-sites-profissionais",
    ],
    relatedProjectSlugs: ["aura-ui", "toolspace", "sintonia"],
    faqs: [
      {
        question: "O Google consegue ler o conteúdo de um site 3D em Three.js?",
        answer:
          "O Google lê perfeitamente quando o texto comercial, títulos, links e JSON-LD ficam no DOM HTML da página e o canvas 3D atua como camada visual ou palco complementar — nunca escondendo textos importantes dentro de imagens ou texturas.",
      },
      {
        question: "Qual a vantagem de um universo 3D único com câmera guiada pela rolagem?",
        answer:
          "Em vez de criar vários canvas WebGL pesados ao longo da página, um único cenário reage ao scroll e ao ponteiro com transições contínuas, economizando memória de GPU e evitando perda de contexto.",
      },
    ],
    sections: [
      {
        heading: "1. Quando o 3D na web agrega valor comercial de verdade",
        paragraphs: [
          "Nem todo site precisa de modelos tridimensionais pesados, mas para estúdios, produtos digitais, plataformas de tecnologia, portfólios de engenharia e lançamentos de marca, o 3D cria diferenciação instantânea frente a páginas genéricas.",
          "Neste portfólio, por exemplo, combinamos um cenário WebGL contínuo que acompanha a rolagem com um Estúdio 3D interativo onde o visitante gira, ativa raio-X e explode camadas de cada projeto.",
        ],
        bullets: [
          "Máximo de dois contextos WebGL ativos simultaneamente na página",
          "Materiais físicos com iluminação procedural sem arquivos externos gigantes",
          "Interação intuitiva tanto com mouse quanto com toque sem travar a rolagem vertical",
        ],
      },
      {
        heading: "2. Separação estrita entre camada WebGL e camada de SEO",
        paragraphs: [
          "Um erro frequente em projetos WebGL é renderizar títulos ou navegação apenas dentro do canvas. Buscadores e leitores de tela dependem de semântica HTML.",
          "Ao manter toda a cópia, breadcrumbs, estudos de caso e schemas JSON-LD pré-renderizados no build estático do Next.js, cada seção continua rápida de indexar mesmo quando o visitante desativa o 3D.",
        ],
      },
    ],
  },
  {
    slug: "nextjs-vs-wordpress-site-para-empresa-seo",
    title:
      "Next.js vs WordPress para site de empresa: velocidade, segurança, manutenção e resultados no SEO",
    seoTitle:
      "Next.js vs WordPress para Empresas: Qual Escolher para SEO e Velocidade em 2026",
    description:
      "Comparativo prático entre Next.js em edge CDN (Cloudflare Pages/Vercel) e WordPress tradicional: performance mobile, plugins, segurança e escalabilidade.",
    category: "SEO & Conversão",
    publishedAt: "2026-11-26",
    updatedAt: "2026-11-29",
    readTime: "6 min",
    accent: "#10b981",
    keywords: [
      "Next.js vs WordPress",
      "melhor tecnologia para site SEO",
      "site rápido Core Web Vitals",
      "exportação estática Cloudflare Pages",
    ],
    stack: ["Next.js", "TypeScript", "Cloudflare Pages", "Vercel"],
    takeaway:
      "WordPress continua útil para redações tradicionais, mas para empresas que querem alta velocidade no celular, zero dor de cabeça com plugins vulneráveis e liberdade para criar ferramentas ou interfaces 3D, Next.js leva ampla vantagem.",
    whatsappPrompt:
      "Olá, Adilson! Li o comparativo Next.js vs WordPress e quero migrar ou construir o site da minha empresa em Next.js.",
    relatedServiceSlugs: [
      "criacao-de-sites-profissionais",
      "calculadoras-ferramentas-micro-saas",
    ],
    relatedProjectSlugs: ["toolspace", "veiculos-maceio"],
    faqs: [
      {
        question: "Um site em Next.js exige manutenção constante de plugins como no WordPress?",
        answer:
          "Não. Quando publicado em exportação estática na Cloudflare Pages ou Vercel, não há painel PHP nem banco exposto recebendo tentativas de invasão ou quebrando após atualização de tema.",
      },
      {
        question: "É possível migrar um site WordPress existente para Next.js mantendo o ranqueamento no Google?",
        answer:
          "Sim. Preservando as URLs importantes ou configurando redirecionamentos 301 e melhorando a velocidade mobile, a migração costuma fortalecer o desempenho orgânico.",
      },
    ],
    sections: [
      {
        heading: "1. Performance mobile e Core Web Vitals na prática",
        paragraphs: [
          "No WordPress, cada novo recurso — formulário, cache, SEO, construtor visual ou pop-up — costuma virar um plugin que injeta scripts e CSS extras em todas as páginas. No celular em rede 4G, isso pesa rapidamente.",
          "Com Next.js exportado estaticamente para uma rede edge como a Cloudflare Pages, o HTML chega pronto do servidor mais próximo do visitante, sem consultas lentas ao banco para exibir páginas institucionais ou artigos.",
        ],
        bullets: [
          "HTML pré-renderizado entregue diretamente pelo edge cache global",
          "Zero risco de incompatibilidade entre dezenas de plugins de terceiros",
          "Controle exato de fontes, scripts, metadados e JSON-LD por rota",
        ],
      },
      {
        heading: "2. Liberdade para transformar o site em ferramenta ou produto",
        paragraphs: [
          "Quando a empresa decide adicionar uma calculadora de orçamento interativa, um showroom 3D em Three.js ou conectar o site a um app React Native, o WordPress começa a exigir adaptações improvisadas. Em Next.js + React, tudo compartilha a mesma arquitetura.",
        ],
      },
    ],
  },
  {
    slug: "seo-e-geo-aparecer-google-chatgpt-perplexity",
    title:
      "SEO Técnico e GEO: como preparar seu site para ranquear no Google e ser citado por ChatGPT, Claude e Perplexity",
    seoTitle:
      "SEO e GEO na Prática: Como Aparecer no Google, ChatGPT, Claude e Perplexity",
    description:
      "Checklist técnico aplicado neste portfólio: canonicals consistentes, JSON-LD por rota, sitemap limpo, RSS, robots.txt para bots de IA, /llms.txt e /llms-full.txt.",
    category: "SEO & Conversão",
    publishedAt: "2026-11-29",
    updatedAt: "2026-11-29",
    readTime: "8 min",
    accent: "#f472b6",
    keywords: [
      "SEO e GEO Brasil",
      "llms.txt e llms-full.txt",
      "aparecer no ChatGPT e Perplexity",
      "dados estruturados JSON-LD",
    ],
    stack: ["Next.js", "TypeScript", "Cloudflare Pages", "Google Gemini"],
    takeaway:
      "Atrair visitantes hoje exige atender dois públicos ao mesmo tempo: buscadores tradicionais (Google/Bing) com páginas dedicadas por intenção e motores de resposta com IA via dados estruturados, clareza factual e llms.txt.",
    whatsappPrompt:
      "Olá, Adilson! Li seu guia de SEO e GEO e quero estruturar meu site para aparecer no Google e nas buscas com IA.",
    relatedServiceSlugs: [
      "criacao-de-sites-profissionais",
      "calculadoras-ferramentas-micro-saas",
    ],
    relatedProjectSlugs: ["toolspace", "aura-ui"],
    faqs: [
      {
        question: "O que é GEO (Generative Engine Optimization)?",
        answer:
          "É a organização do site com respostas diretas, entidades bem definidas, arquivos /llms.txt e dados estruturados para que assistentes como ChatGPT, Perplexity, Claude e Gemini entendam e citem seus serviços com precisão.",
      },
      {
        question: "Ter /llms.txt substitui o sitemap.xml e o SEO tradicional?",
        answer:
          "Não. Eles se complementam: o sitemap.xml, canonicals e HTML semântico garantem indexação sólida no Google e Bing, enquanto /llms.txt e /llms-full.txt facilitam a leitura consolidada por agentes e crawlers de IA.",
      },
    ],
    sections: [
      {
        heading: "1. Arquitetura de páginas por intenção de busca",
        paragraphs: [
          "Um portfólio de página única dificilmente ranqueia bem para termos específicos como 'criação de sites 3D', 'calculadora online para leads' ou 'desenvolvedor React Native'. Buscadores precisam de URLs dedicadas com título, H1 e conteúdo aprofundado para cada tópico.",
          "Por isso, além da home principal, estruturar hubs dedicados de Serviços (/servicos/), Estudos de Caso (/projetos/) e Guias (/blog/) multiplica as portas de entrada orgânica.",
        ],
        bullets: [
          "Um único H1 semântico por página alinhado à intenção principal",
          "Links internos contextualizados entre serviços, estudos de caso e guias",
          "Canônicos consistentes respeitando trailing slash e host oficial",
        ],
      },
      {
        heading: "2. JSON-LD específico por tipo de página e feed RSS",
        paragraphs: [
          "Evite repetir um único bloco genérico de FAQPage em todas as rotas. Cada página deve expor o grafo Schema.org exato do que ela representa: ProfilePage e OfferCatalog na home, Service nos serviços, SoftwareApplication nos projetos e Article + BreadcrumbList + FAQPage nos guias.",
          "Publicar um feed RSS (/feed.xml) também acelera a descoberta de novos artigos por leitores e agregadores.",
        ],
      },
      {
        heading: "3. Preparação para buscadores e agentes de IA (GEO)",
        paragraphs: [
          "Crawlers como OAI-SearchBot, PerplexityBot, ClaudeBot e Googlebot precisam encontrar permissão explícita no robots.txt e respostas objetivas logo no início das seções.",
          "Manter os arquivos /llms.txt (índice enxuto) e /llms-full.txt (catálogo completo em markdown) atualizados automaticamente a partir da mesma fonte de dados do site evita informações desatualizadas.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticleWordCount(article: Article): number {
  const parts = [
    article.title,
    article.description,
    article.takeaway,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...article.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
