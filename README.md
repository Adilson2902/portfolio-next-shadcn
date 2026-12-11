<div align="center">

# Adilson Adriano — Portfólio de Engenharia Web, Estúdio 3D & Currículo Interativo

**Portfólio open-source e currículo interativo (PT-BR / EN + PDF A4 ATS + `.txt`) construído com Next.js 16, React 19, TypeScript estrito, Three.js / React Three Fiber v9, Tailwind CSS v4 e exportação estática na Cloudflare Pages — reunindo todos os 18 estudos de caso e 22 subdomínios ativos do ecossistema `*.toolspace.com.br`.**

[![Site ao Vivo](https://img.shields.io/badge/Live-adilson.toolspace.com.br-8b5cf6?style=for-the-badge&logo=cloudflare&logoColor=white)](https://adilson.toolspace.com.br/)
[![Currículo Interativo](https://img.shields.io/badge/CV_%2F_Currículo-PT--BR_%7C_EN-10b981?style=for-the-badge)](https://adilson.toolspace.com.br/curriculo/)
[![Next.js 16.1](https://img.shields.io/badge/Next.js-16.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.1-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5_Strict-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js & R3F 9](https://img.shields.io/badge/Three.js_0.179-R3F_9.4-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Static_Export-f38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://pages.cloudflare.com/)

[🌐 Portfólio](https://adilson.toolspace.com.br/) · [📄 Currículo / CV](https://adilson.toolspace.com.br/curriculo/) · [🧊 Estúdio 3D](https://adilson.toolspace.com.br/#studio-3d) · [📂 18 Estudos de Caso](https://adilson.toolspace.com.br/projetos/) · [📝 Artigos](https://adilson.toolspace.com.br/blog/) · [🛠️ Serviços](https://adilson.toolspace.com.br/servicos/) · [🤖 llms.txt](https://adilson.toolspace.com.br/llms.txt)

</div>

---

## 🛠️ Stack Tecnológica & Arquitetura

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=nextjs,react,ts,rust,tailwind,threejs,vite,nodejs,nestjs,express,supabase,postgres,cloudflare,jest,git,github&theme=dark" alt="Stack Principal: Next.js, React, TypeScript, Rust, Tailwind CSS, Three.js, Vite, Node.js, NestJS, Express, Supabase, PostgreSQL, Cloudflare, Jest, Git e GitHub" />
  </a>
</p>

| Camada | Tecnologias & Padrões |
| :--- | :--- |
| **Core & Rendering** | `Next.js 16.1` (`output: "export"`, `trailingSlash: true`), `React 19.1`, `TypeScript 5` (strict), Server Components por padrão com ilhas interativas mínimas |
| **Design System & CSS** | `Tailwind CSS v4`, `Aura UI` (`aura-ui-tailwind`, `aura-ui-components`, `aura-ui-effects`), CSS modular em `src/styles/` + tema Space-Grape & folha `@media print` A4 ATS |
| **3D, WebGL & Motion** | `Three.js 0.179`, `@react-three/fiber 9.4`, `PMREMGenerator`, `InstancedMesh`, `THREE.MathUtils.damp`, `motion/react` (`LazyMotion` + `domAnimation`), previews CSS 3D |
| **Qualidade & Testes** | `Jest 30`, `Testing Library`, `ESLint 9` (flat config, zero warnings), `tsc --noEmit`, validações de consistência de dados e anti-fabricação |
| **Deploy, SEO & GEO** | `Cloudflare Pages` (`functions/_middleware.ts`, `public/_headers`), `sitemap.xml` (38 rotas canônicas), `JSON-LD` por rota, `RSS 2.0`, `llms.txt` & `llms-full.txt` |

---

## ✨ Destaques Técnicos

### 📄 1. Currículo Interativo (`/curriculo/`) & Exportação PDF / `.txt` ATS
- **Rota dedicada compatível com exportação estática (`/curriculo/`)**: experiência completa na estética Space-Grape com alternância **PT-BR / EN**, download em 1 clique do currículo em texto puro ATS (`.txt`), cópia em 1 clique de e-mail e resumo ATS, exibição detalhada dos 6 produtos principais, resumo das 8 verticais especializadas, diretório agrupado de todos os **22 subdomínios HTTPS ativos** e impressão/PDF A4 em alto contraste (`src/styles/print.css`).
- **Fonte única de verdade (`src/lib/portfolio.ts`)**: `profile`, `resume`, `projects` (18) e `liveSites` (22) alimentam simultaneamente a Home, `/curriculo/`, a impressão rápida da Home (`Resume`), os estudos de caso `/projetos/[slug]/`, os grafos `JSON-LD` (`GlobalJsonLd`, `HomeJsonLd`, `ResumeJsonLd`) e os feeds `/llms*.txt`.

### 🧊 2. Universo WebGL (`World3D`) & Estúdio 3D Interativo (`Studio3D`)
- **`World3D` persistente**: um único `<Canvas>` WebGL em tela cheia com câmera S-curve guiada por scroll via listeners passivos (`scroll` + `ResizeObserver` — sem leituras de layout dentro de `useFrame`), interpolação independente de taxa de atualização (`THREE.MathUtils.damp`), iluminação procedural (`PMREMGenerator`), `InstancedMesh` e ajuste automático de intensidade em mobile para preservar legibilidade.
- **Resiliência & Performance WebGL**: `WebGLErrorBoundary` + listeners `webglcontextlost`/`webglcontextrestored` com fallback automático para prévia CSS 3D; detecção reativa de `prefers-reduced-motion` e viewport compacto (`matchMedia`), liberação imediata do contexto de probe via `WEBGL_lose_context`, montagem em `requestIdleCallback` no mobile e `frameloop` pausado fora da viewport (`IntersectionObserver`).
- **`SpatialHUD3D` responsivo**: recolhe automaticamente em um controle compacto no mobile (`<= 768px`) para eliminar sobreposição com CTAs, alterna atmosferas (`Orbital`, `Cyber`, `Zen`), pausa/ativa o 3D com persistência em `localStorage` e acompanha a seção/rota ativa (incluindo `CURRÍCULO`).
- **`Studio3D` interativo**: esculturas procedurais WebGL para todos os **18 projetos** (incluindo arquiteturas `ide` para `toolspaceDev` e `game3d` para `Valen Rush` / `VidaSim`), rotação `360°`, **Auto-Órbita**, **Raio-X**, **Explodir 3D**, **Zoom -/+**, **Resetar** e telemetria focada em papel técnico, decisões de arquitetura e escopo verificável.

### ⚡ 3. Higiene de React 19, Motion & SEO/GEO
- **Hidratação limpa no React 19**: `SectionReveal` sincroniza estado inicial SSR/cliente via `useSyncExternalStore` (zero hydration mismatch) e datas editoriais usam `formatDatePtBr()` em `UTC` (`src/lib/seo.ts`).
- **Bundle enxuto**: `Hero` e `ProofRibbon` como Server Components, filtros de `Projects` com `<LazyMotion features={domAnimation}>`, e dependências não utilizadas / assets legados removidos do build estático.
- **38 rotas HTML canônicas**: `/` (narrativa enxuta para recrutadores), `/curriculo/`, `/projetos/` (+ **18 estudos de caso**), `/servicos/` (+ 7 páginas de serviço + simulador e FAQ dedicados) e `/blog/` (+ 8 guias técnicos), com `robots.ts`, `sitemap.ts`, `feed.xml`, `llms.txt` e `llms-full.txt`.

---

## 🌐 Ecossistema Completo — 22 Subdomínios no Ar & 18 Projetos

### Produtos & Apps Principais (7 subdomínios)
| Projeto | Descrição & Arquitetura | Produção / Código / Estudo de Caso |
| :--- | :--- | :--- |
| **Toolspace** | Hub central com **+400 ferramentas online gratuitas** e app Android em Expo (`Next.js`, `TypeScript`, `Supabase`, `Expo`) | [www.toolspace.com.br](https://www.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace/) |
| **Aura UI** | Design system React 19 + Tailwind v4 + React Native: **154 comp. web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 comp. React Native, 33 temas**, Registry shadcn, CLI e servidor MCP (`npx aura-ui-mcp`) | [aura.toolspace.com.br](https://aura.toolspace.com.br) · [GitHub MCP](https://github.com/Adilson2902/aura-ui-mcp) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/aura-ui/) |
| **toolspaceDev** | IDE em **Rust** com o quadro Kanban como tela principal integrando Azure DevOps, Jira, Trello, GitHub, GitLab e Linear a qualquer agente CLI do backlog ao PR | [dev.toolspace.com.br](https://dev.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-dev/) |
| **Valen Rush** | ARPG anime de combos 3D grátis no navegador e celular (*Crônicas de Valtara*): 4 classes no Dia 1, 12 heróis, combos aéreos, chefes multi-fase e co-op 1–4 (`Three.js`, `WebGL`, `TypeScript`, `React`) | [valenrush.toolspace.com.br](https://valenrush.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/valen-rush/) |
| **VidaSim** | Simulador de vida brasileiro grátis no navegador: 12 capitais, prova do Detran/CNH, 32 carreiras, música, atuação, política, fama, Reality Casa Vigiada BR e 27 cenários 2D | [vidasim.toolspace.com.br](https://vidasim.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/vidasim/) |
| **Sintonia** | App de compatibilidade (swipe com % de sintonia), roleta de vídeo ao vivo com consentimento e salas de chat em tempo real (`Vite`, `React`, `Express`, `Socket.io`) | [sintonia.toolspace.com.br](https://sintonia.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/sintonia/) |
| **Portfólio 3D** | Este site — portfólio, Estúdio 3D WebGL, 18 estudos de caso, guias técnicos e currículo web/PDF ATS | [adilson.toolspace.com.br](https://adilson.toolspace.com.br) · [GitHub](https://github.com/Adilson2902/portfolio-next-shadcn) |

### Verticais Especializadas & 3D (8 subdomínios)
| Vertical | Escopo Verificado | Produção & Estudo de Caso |
| :--- | :--- | :--- |
| **Toolspace FIPE 3D** | Tabela FIPE (carros, motos e caminhões) por modelo, código ou placa + showroom 3D, IPVA e guia de negociação | [fipe.toolspace.com.br](https://fipe.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-fipe/) |
| **Toolspace Fitness 3D** | Treino musculação/HIIT com PAR-Q em 7 etapas, 42 exercícios 3D, dieta brasileira com IA e calculadoras de calorias, macros, água e IMC | [fitness.toolspace.com.br](https://fitness.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-fitness/) |
| **toolspaceMed (Medicina IA)** | Plataforma de Medicina com IA (MedSynapse): dúvidas no MedBot, flashcards de PDFs e simulados por especialidade | [medicina.toolspace.com.br](https://medicina.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-med/) |
| **Toolspace ENEM** | Calculadora de nota TRI, pesos do SISU, simulados, revisão rápida e redação no navegador | [enem.toolspace.com.br](https://enem.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-enem/) |
| **Toolspace Residência** | Preparação para Residência Médica com guias, banco de questões, simulados, cronograma e revisão | [residencia.toolspace.com.br](https://residencia.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-residencia/) |
| **Toolspace Crédito** | Simulador de financiamento (carro, imóvel, pessoal): tabela SAC vs Price, amortização extra e consórcio | [credito.toolspace.com.br](https://credito.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-credito/) |
| **Toolspace Energia** | Simulador de conta de luz (dados ANEEL) para 88 aparelhos, custo por estado, bandeira, solar e carro elétrico | [energia.toolspace.com.br](https://energia.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-energia/) |
| **Toolspace MEI** | Hub MEI e Simples Nacional: CNAEs permitidos, cálculo do DAS, Fator R, simulação tributária e guia DASN-SIMEI | [mei.toolspace.com.br](https://mei.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace-mei/) |

### Hubs Temáticos & Atalhos (7 subdomínios)
- **CLT & RH** — [clt.toolspace.com.br](https://clt.toolspace.com.br) (Salário líquido, rescisão CLT, INSS, IRRF, horas extras, 13º e férias)
- **Finanças** — [financas.toolspace.com.br](https://financas.toolspace.com.br) (Consignado CLT, quitação de dívidas, juros compostos, CDI e IRPF)
- **Impostos & Reforma** — [impostos.toolspace.com.br](https://impostos.toolspace.com.br) (Reforma Tributária CBS/IBS/IS, CNPJ alfanumérico, Split Payment e XML NF-e)
- **Boleto & CNAB** — [boleto.toolspace.com.br](https://boleto.toolspace.com.br) (Validador FEBRABAN, linha digitável, PDF e CNAB 240/400)
- **Imóveis** — [imoveis.toolspace.com.br](https://imoveis.toolspace.com.br) (IPTU, financiamento SAC/Price, ITBI, FGTS, aluguel vs comprar e contratos PDF)
- **Veículos & IPVA** — [carros.toolspace.com.br](https://carros.toolspace.com.br) (IPVA à vista vs CDI, custo anual do carro, financiamento e álcool vs gasolina)
- **Jogos Online** — [jogos.toolspace.com.br](https://jogos.toolspace.com.br) (Hub com 80+ jogos grátis no navegador: VidaSim, Termo, 2048, Sudoku, Xadrez e arcades 3D)

### Estudos de arquitetura documentados (4 estudos com prévia 3D & estudo de caso)
- **Auto Escola Manager** (`React`, `TypeScript`, `Tailwind CSS`) — [Estudo de caso](https://adilson.toolspace.com.br/projetos/auto-escola-manager/)
- **Veículos Maceió** (`Next.js`, `React Native`, `Supabase`) — [Estudo de caso](https://adilson.toolspace.com.br/projetos/veiculos-maceio/)
- **Estetico Masso** (`Next.js`, `React Native`, `TypeScript`) — [Estudo de caso](https://adilson.toolspace.com.br/projetos/estetico-masso/)
- **Sites para Casamento** (`Next.js`, `Expo`, `NestJS`) — [Estudo de caso](https://adilson.toolspace.com.br/projetos/sites-para-casamento/)

---

## 📁 Estrutura do Projeto

```text
├── functions/
│   └── _middleware.ts                 # Redirect 301 de *.pages.dev para adilson.toolspace.com.br
├── public/
│   ├── _headers                       # Segurança, MIME types (OG PNG, RSS, llms.txt) e cache edge
│   ├── ads.txt                        # Verificação AdSense
│   └── myphoto.jpeg                   # Retrato otimizado usado no Hero e JSON-LD
└── src/
    ├── app/
    │   ├── layout.tsx                 # RootLayout, GlobalJsonLd, World3DProvider/Canvas, HUD, Navbar/Footer
    │   ├── page.tsx                   # Home enxuta orientada a recrutadores e engenharia
    │   ├── globals.css                # Orquestrador de imports Tailwind v4, Aura UI e src/styles/*
    │   ├── curriculo/page.tsx         # Página dedicada /curriculo/ (PT-BR/EN, ATS copy/.txt, PDF A4)
    │   ├── projetos/                  # Hub /projetos/ e 18 estudos de caso /projetos/[slug]/
    │   ├── servicos/                  # Hub /servicos/ (com simulador e FAQ) e /servicos/[slug]/
    │   ├── blog/                      # Hub /blog/ e guias /blog/[slug]/
    │   ├── feed.xml/route.ts          # Feed RSS 2.0 estático
    │   ├── llms.txt/route.ts          # Resumo GEO para crawlers e agentes de IA
    │   ├── llms-full.txt/route.ts     # Referência técnica completa para LLMs
    │   ├── opengraph-image.tsx        # OpenGraph 1200×630 gerado no build
    │   ├── robots.ts                  # Diretivas para mecanismos de busca e bots de IA
    │   └── sitemap.ts                 # Sitemap XML com 38 URLs HTML canônicas
    ├── styles/                        # CSS modular (tokens, base, chrome, sections, studio3d, curriculo, print)
    ├── components/
    │   ├── World3D/                   # Universo WebGL global, WebGLErrorBoundary, SpatialHUD3D, capabilities
    │   ├── Studio3D/                  # Palco 3D interativo + esculturas procedurais WebGL com fallback CSS
    │   ├── Resume/                    # Currículo interativo (ResumePageView) + folha de impressão (Resume)
    │   ├── SectionReveal/             # Reveal GPU hydration-safe (useSyncExternalStore + IntersectionObserver)
    │   ├── Hero/                      # Primeira dobra RSC + ilha client PrintResumeButton
    │   ├── Projects/                  # Grid com LazyMotion + filtros + previews isométricos 3D
    │   ├── TechStack/, Skills/, Activity/, DeliveryVelocity/, LiveSites/, InsightsPreview/
    │   ├── Navbar/, Footer/, FloatingCTA/, ProofRibbon/, Contact/, Breadcrumbs/
    │   ├── Services/, SolutionsConfigurator/, FAQ/, ServiceIcon/, TechIcon/, BlogCatalog/, JsonLd/
    └── lib/
        ├── portfolio.ts               # Fonte única: profile, resume, 18 projects, 22 liveSites, techGroups
        ├── seo.ts                     # Canonical URLs, formatDatePtBr (UTC) e builders JSON-LD
        ├── services.ts                # Catálogo das 7 frentes de serviço
        └── articles.ts                # 8 guias técnicos
```

---

## ✍️ Personalizando Seções Opcionais do Currículo

Por política de veracidade do repositório, os campos opcionais `experience`, `education` e `languages` em [`src/lib/portfolio.ts`](./src/lib/portfolio.ts) iniciam vazios (`[]`) e só são renderizados em `/curriculo/` e no PDF quando preenchidos com dados confirmados:

```ts
// src/lib/portfolio.ts -> export const resume: ResumeData
experience: [
  {
    role: "Engenheiro Front-end",
    company: "Nome da Empresa",
    period: "2023 — Atual",
    location: "Remoto",
    highlights: ["Principais entregas e resultados mensuráveis."],
    stack: ["React", "Next.js", "TypeScript"],
  },
],
education: [
  {
    degree: "Curso / Graduação",
    institution: "Instituição",
    period: "2020 — 2024",
  },
],
languages: [
  { language: "Português", level: "Nativo" },
  { language: "Inglês", level: "Técnico / Leitura e escrita" },
],
```

---

## 🚀 Rodando Localmente

```bash
# 1. Clonar o repositório
git clone https://github.com/Adilson2902/portfolio-next-shadcn.git
cd portfolio-next-shadcn

# 2. Instalar dependências
npm install

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

*(Opcional: defina `NEXT_PUBLIC_GA_ID` em `.env.local` para sobrescrever o ID padrão do Google Analytics 4.)*

### Scripts disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o ambiente de desenvolvimento (`next dev --turbopack`) |
| `npm run typecheck` | Validação estrita de tipos (`tsc --noEmit`) |
| `npm run lint` | Análise estática com ESLint 9 (`eslint .`) |
| `npm test` | Executa toda a suíte de testes unitários e de integração (`jest`) |
| `npm run test:watch` | Executa o Jest em modo watch |
| `npm run test:coverage` | Gera relatório de cobertura em `coverage/` |
| `npm run build` | Gera a exportação estática completa em `out/` para a Cloudflare Pages (`next build`) |

---

## 👨‍💻 Autor & Contato

- 📍 **Localização**: Maceió, AL — Brasil · Remoto
- 🌐 **Portfólio**: [adilson.toolspace.com.br](https://adilson.toolspace.com.br/)
- 📄 **Currículo / CV**: [adilson.toolspace.com.br/curriculo](https://adilson.toolspace.com.br/curriculo/)
- 💼 **LinkedIn**: [linkedin.com/in/adilson-adriano-062018197](https://www.linkedin.com/in/adilson-adriano-062018197)
- 🐙 **GitHub**: [github.com/Adilson2902](https://github.com/Adilson2902)
- 💬 **WhatsApp**: [+55 (81) 98264-4557](https://wa.me/5581982644557)
- 📧 **E-mails**: `contato@toolspace.com.br` · `nunojraa3@gmail.com`
