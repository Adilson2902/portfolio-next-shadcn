<div align="center">

# Adilson Adriano — Portfólio 3D, Estúdio WebGL & Hub SEO/GEO

**Portfólio oficial e vitrine comercial de engenharia web, experiências 3D interativas, ferramentas SaaS e aplicativos mobile.**

[![Site ao Vivo](https://img.shields.io/badge/Live-adilson.toolspace.com.br-8b5cf6?style=for-the-badge&logo=cloudflare&logoColor=white)](https://adilson.toolspace.com.br/)
[![Next.js 16.1](https://img.shields.io/badge/Next.js-16.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.1-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js 0.179](https://img.shields.io/badge/Three.js-0.179-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Export-f38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://pages.cloudflare.com/)
[![Jest](https://img.shields.io/badge/Tests-17_suites_%7C_43_passing-10b981?style=for-the-badge&logo=jest&logoColor=white)](./jest.config.js)

[🌐 Site ao vivo](https://adilson.toolspace.com.br/) · [🧊 Estúdio 3D](https://adilson.toolspace.com.br/#studio-3d) · [🛠️ Serviços](https://adilson.toolspace.com.br/servicos/) · [📂 Estudos de Caso](https://adilson.toolspace.com.br/projetos/) · [📝 Guias & Blog](https://adilson.toolspace.com.br/blog/) · [🤖 llms.txt](https://adilson.toolspace.com.br/llms.txt)

</div>

---

## 🛠️ Stack Tecnológica & Ferramentas

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,threejs,vite,nodejs,nestjs,express,supabase,postgres,cloudflare,vercel,jest,git,github&theme=dark" alt="Stack Principal: Next.js, React, TypeScript, Tailwind CSS, Three.js, Vite, Node.js, NestJS, Express, Supabase, PostgreSQL, Cloudflare, Vercel, Jest, Git e GitHub" />
  </a>
</p>

| Camada | Tecnologias Utilizadas |
| :--- | :--- |
| **Front-end & UI** | `Next.js 16.1` (`output: "export"`), `React 19.1`, `TypeScript 5` (strict), `Tailwind CSS v4`, `Aura UI` (`aura-ui-components`, `aura-ui-effects`, `aura-ui-core`), `Radix UI`, `shadcn/ui` |
| **3D, WebGL & Motion** | `Three.js 0.179`, `@react-three/fiber 9`, `PMREMGenerator`, `InstancedMesh`, `Motion` (`motion/react`), perspectivas CSS 3D |
| **Mobile & Tempo Real** | `React Native`, `Expo`, `Socket.io`, `Express`, `NestJS`, `Supabase`, `PostgreSQL` |
| **Fluxo com IA** | `Cursor`, `Claude`, `ChatGPT / OpenAI`, `Google Gemini`, APIs de LLM (`Groq`, `OpenRouter`) |
| **Infra, SEO & Qualidade** | `Cloudflare Pages` (`functions/_middleware.ts`, `public/_headers`), `Jest`, `Testing Library`, `ESLint 9`, `Sitemap XML`, `JSON-LD`, `RSS 2.0`, `llms.txt` |

---

## ✨ Destaques de Engenharia 3D & SEO/GEO

### 🧊 1. Universo 3D Persistente & Estúdio 3D Interativo
- **Universo 3D guiado por rolagem (`World3D`)**: um único `<Canvas>` WebGL persistente em tela cheia com câmera em trajetória S-curve controlada pelo scroll, iluminação de estúdio procedural (`PMREMGenerator`), monumento cristalino com satélites orbitais, corredor de poliedros via `InstancedMesh`, grid de perspectiva e campo estelar.
- **HUD Espacial 3D (`SpatialHUD3D`)**: exibe o capítulo ativo na rolagem (`HERO`, `ESTÚDIO 3D`, `PROJETOS`, `SERVIÇOS` etc.), alterna atmosferas (`Orbital`, `Cyber`, `Zen`) e permite pausar/ativar o WebGL com preferência salva em `localStorage`.
- **Estúdio 3D Interativo (`#studio-3d`)**: palco WebGL dedicado com rotação por arraste `360°`, **Auto-Órbita**, modo **Raio-X** (wireframe), **Explodir 3D** (separação animada de camadas), **Zoom -/+**, **Resetar** e **7 esculturas procedurais** correspondentes a cada projeto do portfólio — com fallback automático em CSS 3D quando WebGL está pausado ou indisponível.
- **Orçamento de Performance Mobile**: importação dinâmica client-only (`ssr: false`), respeito automático a `prefers-reduced-motion` e `Save-Data`, montagem adiada via `requestIdleCallback` em dispositivos compactos e pausa de `frameloop` fora da viewport com `IntersectionObserver`.

### 🔍 2. SEO Técnico, Hubs de Conversão & GEO (Buscadores com IA)
- **26 rotas HTML canônicas indexáveis** no `sitemap.xml` com `trailingSlash: true` e tags `<link rel="canonical">` consistentes:
  - `/` — Portfólio principal, Estúdio 3D, Cockpit de Entrega com IA e Simulador de Escopo (30s)
  - `/servicos/` + **7 páginas de serviço** (incluindo destaque para `/servicos/sites-3d-interativos-threejs/`)
  - `/projetos/` + **7 estudos de caso** com Estúdio 3D embutido e arquitetura detalhada
  - `/blog/` + **8 guias técnicos e estratégicos** com filtro por categoria, sumário clicável e FAQs
- **JSON-LD contextual por rota**: `WebSite` e `Person` globais (com `sameAs` incluindo LinkedIn, GitHub e subdomínios) e grafos específicos por página (`ProfilePage`, `ProfessionalService`, `Service`, `SoftwareApplication`, `CollectionPage`, `Blog`, `Article`, `BreadcrumbList`, `FAQPage`).
- **Descoberta para IA & RSS**: `/feed.xml` (RSS 2.0), `/llms.txt`, `/llms-full.txt`, diretivas no `robots.txt` para `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ClaudeBot` e `PerplexityBot`.
- **Deploy estático na Cloudflare Pages**: redirecionamento `301` de `*.pages.dev` para o domínio canônico em [functions/_middleware.ts](./functions/_middleware.ts) e cabeçalhos `Content-Type` / cache em [public/_headers](./public/_headers).

---

## 🌐 Ecossistema & Projetos

### Em produção (ao vivo)
| Projeto | Descrição | Link / Estudo de Caso |
| :--- | :--- | :--- |
| **Toolspace** | Plataforma com **+400 ferramentas online gratuitas**, hubs temáticos e app Android (`Next.js`, `TypeScript`, `Supabase`, `Expo`) | [toolspace.com.br](https://www.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/toolspace/) |
| **Aura UI** | Design system próprio em monorepo com pacotes `aura-ui-*` publicados no npm e efeitos 3D (`TypeScript`, `React`, `Tailwind CSS`, `pnpm`) | [aura.toolspace.com.br](https://aura.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/aura-ui/) |
| **Sintonia** | Aplicação web com matching, chat em tempo real via WebSocket e privacidade local (`Vite`, `React`, `Express`, `Socket.io`) | [sintonia.toolspace.com.br](https://sintonia.toolspace.com.br) · [Estudo de caso](https://adilson.toolspace.com.br/projetos/sintonia/) |
| **Hubs Toolspace** | Subdomínios dedicados para **ENEM**, **Medicina** (MedSynapse + MedBot) e **Residência Médica** | [ENEM](https://enem.toolspace.com.br) · [Medicina](https://medicina.toolspace.com.br) · [Residência](https://residencia.toolspace.com.br) |

### Modelos adaptáveis para negócios (prévia 3D + estudo de caso no ar)
| Modelo | Segmento & Stack | Estudo de Caso & 3D |
| :--- | :--- | :--- |
| **Auto Escola Manager** | Gestão de alunos, instrutores, frota e agenda (`React`, `TypeScript`, `Tailwind CSS`) | [Ver estudo de caso](https://adilson.toolspace.com.br/projetos/auto-escola-manager/) |
| **Veículos Maceió** | Portal automotivo e catálogo filtrável web/mobile (`Next.js`, `React Native`, `Supabase`) | [Ver estudo de caso](https://adilson.toolspace.com.br/projetos/veiculos-maceio/) |
| **Estetico Masso** | Vitrine de tratamentos e fluxo de agendamento (`Next.js`, `React Native`, `TypeScript`) | [Ver estudo de caso](https://adilson.toolspace.com.br/projetos/estetico-masso/) |
| **Sites para Casamento** | Páginas de evento, RSVP e lista de presentes (`Next.js`, `Expo`, `NestJS`) | [Ver estudo de caso](https://adilson.toolspace.com.br/projetos/sites-para-casamento/) |

---

## 📁 Estrutura do Projeto

```text
├── functions/
│   └── _middleware.ts                 # Redirect 301 de *.pages.dev para adilson.toolspace.com.br
├── public/
│   ├── _headers                       # MIME types (OG PNG, RSS, llms.txt) e cache na Cloudflare Pages
│   └── ads.txt
└── src/
    ├── app/
    │   ├── page.tsx                   # Home com HomeJsonLd, Hero, Estúdio 3D e seções comerciais
    │   ├── layout.tsx                 # GlobalJsonLd, World3DProvider, World3DCanvas e SpatialHUD3D
    │   ├── servicos/                  # Hub /servicos/ e páginas /servicos/[slug]/
    │   ├── projetos/                  # Hub /projetos/ e estudos de caso /projetos/[slug]/
    │   ├── blog/                      # Hub /blog/ e 8 guias /blog/[slug]/
    │   ├── feed.xml/route.ts          # Feed RSS 2.0 estático
    │   ├── llms.txt/route.ts          # Índice GEO para agentes de IA
    │   ├── llms-full.txt/route.ts     # Contexto técnico completo para LLMs
    │   ├── opengraph-image.tsx        # Imagem OpenGraph 1200x630 gerada no build
    │   ├── robots.ts                  # Diretivas para Googlebot, Bingbot e crawlers de IA
    │   └── sitemap.ts                 # Sitemap XML com as 26 URLs HTML canônicas
    ├── components/
    │   ├── World3D/                   # Universo 3D WebGL global + SpatialHUD3D
    │   ├── Studio3D/                  # Palco 3D interativo + 7 esculturas procedurais
    │   ├── Hero/                      # Primeira dobra + retrato 3D em camadas
    │   ├── Projects/                  # Grid filtrável + previews isométricos 3D
    │   ├── DeliveryVelocity/          # Cockpit interativo de engenharia com IA
    │   ├── Services/                  # Banner Web 3D + catálogo de soluções
    │   ├── SolutionsConfigurator/     # Simulador interativo de escopo em 30s
    │   ├── TechIcon/                  # Mapeamento SVG oficial de stack e ferramentas de IA
    │   └── JsonLd/                    # Grafos Schema.org estruturados por rota
    └── lib/
        ├── portfolio.ts               # Perfil, projetos, ecossistema no ar, stack e FAQs
        ├── services.ts                # Catálogo completo das 7 frentes de serviço
        ├── articles.ts                # 8 artigos técnicos de SEO/GEO
        └── seo.ts                     # Canonical URLs e builders de BreadcrumbList / FAQPage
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

### Scripts disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o ambiente de desenvolvimento (`next dev --turbopack`) |
| `npm run typecheck` | Validação estrita de tipos (`tsc --noEmit`) |
| `npm run lint` | Análise estática com ESLint 9 (`eslint .`) |
| `npm test` | Executa a suíte completa de testes unitários e de integração (`jest`) |
| `npm run build` | Gera a exportação estática completa na pasta `out/` (`next build`) |

---

## 👨‍💻 Autor & Contato

- 🌐 **Portfólio**: [adilson.toolspace.com.br](https://adilson.toolspace.com.br/)
- 💼 **LinkedIn**: [linkedin.com/in/adilson-adriano-062018197](https://www.linkedin.com/in/adilson-adriano-062018197)
- 🐙 **GitHub**: [github.com/Adilson2902](https://github.com/Adilson2902)
- 💬 **WhatsApp**: [+55 (81) 98264-4557](https://wa.me/5581982644557)
- 📧 **E-mail**: `nunojraa3@gmail.com`
