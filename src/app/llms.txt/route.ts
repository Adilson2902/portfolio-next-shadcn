import { articles } from "@/lib/articles";
import { faqs, liveSites, profile, projects } from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${profile.name} — Desenvolvimento Web, Mobile, 3D & Ferramentas Online`,
    "",
    `> Portfólio oficial e canal de contratação de ${profile.name} (${toCanonicalUrl("/")}). Criação de sites de alta conversão para empresas, interfaces 3D interativas em Three.js/WebGL, calculadoras, micro-SaaS, sistemas web e aplicativos Android/iOS com entrega acelerada por IA e código próprio testado.`,
    "",
    "## Índices e Feeds",
    `- Portfólio & Estúdio 3D: ${toCanonicalUrl("/")}`,
    `- Catálogo de Serviços: ${toCanonicalUrl("/servicos")}`,
    `- Estudos de Caso & Projetos: ${toCanonicalUrl("/projetos")}`,
    `- Guias & Artigos (Blog): ${toCanonicalUrl("/blog")}`,
    `- Feed RSS: ${profile.site}/feed.xml`,
    `- Referência completa para LLMs: ${profile.site}/llms-full.txt`,
    "",
    "## Diferenciais de Entrega e Velocidade",
    "- Engenharia assistida por IA no fluxo diário: Cursor, Claude, ChatGPT / OpenAI e Google Gemini.",
    "- Design system próprio publicado (Aura UI) com componentes e efeitos 3D otimizados para celular.",
    "- Experiência prática de produção no Toolspace: plataforma no ar com mais de 400 ferramentas gratuitas e aplicativo Android.",
    "- Código próprio com TypeScript estrito, testes automatizados (Jest / Testing Library / Vitest), SEO técnico, JSON-LD e WebGL progressivo.",
    "",
    "## Serviços Disponíveis para Empresas e Empreendedores",
    ...services.map(
      (service) =>
        `- ${service.name}: ${toCanonicalUrl(`/servicos/${service.slug}`)} — ${service.description}`,
    ),
    "",
    "## Produtos e Ecossistema Verificados no Ar",
    ...liveSites.map((site) => `- ${site.name}: ${site.url} — ${site.description}`),
    "",
    "## Estudos de Caso em Portfólio",
    ...projects.map(
      (project) =>
        `- ${project.name} (${project.nicheLabel}, status: ${project.status}): ${toCanonicalUrl(`/projetos/${project.slug}`)} — ${project.description} [${project.stack.join(", ")}]`,
    ),
    "",
    "## Guias e Artigos Publicados",
    ...articles.map(
      (article) =>
        `- ${article.title}: ${toCanonicalUrl(`/blog/${article.slug}`)} — ${article.description}`,
    ),
    "",
    "## Perguntas Frequentes",
    ...faqs.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    "## Contato Direto e Orçamentos",
    `- WhatsApp: ${profile.whatsapp}`,
    `- E-mail: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Repositório do portfólio: ${profile.githubRepo}`,
    `- Simulador interativo de escopo (30s): ${profile.site}/#solutions`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
