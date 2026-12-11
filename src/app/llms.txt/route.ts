import { articles } from "@/lib/articles";
import {
  faqs,
  getLiveSitesByCategory,
  liveSites,
  profile,
  projects,
  resume,
} from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export const dynamic = "force-static";

export function GET() {
  const productSites = getLiveSitesByCategory("product");
  const verticalSites = getLiveSitesByCategory("vertical");
  const hubSites = getLiveSitesByCategory("hub");

  const lines = [
    `# ${profile.name} — ${profile.role}`,
    "",
    `> Portfólio e currículo oficial de ${profile.name} (${toCanonicalUrl("/")}). ${profile.headline} Criador do ecossistema Toolspace (${liveSites.length} subdomínios HTTPS ativos em *.toolspace.com.br, +400 ferramentas online e app Android em Expo), autor do design system Aura UI (154 componentes web, 44 efeitos 3D em CSS, 4 cenas WebGL, 69 componentes React Native, 33 temas, Registry shadcn, CLI e servidor MCP npx aura-ui-mcp), criador da IDE em Rust toolspaceDev, do ARPG 3D Valen Rush, do simulador VidaSim, do app em tempo real Sintonia e de 8 verticais especializadas.`,
    "",
    "## Índices e Feeds",
    `- Portfólio & Estúdio 3D: ${toCanonicalUrl("/")}`,
    `- Currículo / CV (Web + PDF ATS): ${toCanonicalUrl("/curriculo")}`,
    `- Estudos de Caso & Projetos (${projects.length}): ${toCanonicalUrl("/projetos")}`,
    `- Catálogo de Serviços & Simulador: ${toCanonicalUrl("/servicos")}`,
    `- Guias & Artigos Técnicos (Blog): ${toCanonicalUrl("/blog")}`,
    `- Feed RSS: ${profile.site}/feed.xml`,
    `- Referência completa para LLMs: ${profile.site}/llms-full.txt`,
    "",
    "## Resumo Profissional & Disponibilidade",
    `- Cargo alvo: ${resume.headline}`,
    `- Localização / Modelo: ${resume.locationLabel}`,
    `- Disponibilidade: ${resume.availabilityLabel}`,
    `- Perfil: ${resume.summaryPt}`,
    "",
    "## Stack & Diferenciais de Engenharia",
    ...resume.skillCategories.map(
      (cat) => `- ${cat.label}: ${cat.items.join(", ")}`,
    ),
    ...resume.coreDifferentialsPt.map((item) => `- ${item}`),
    "",
    `## Ecossistema Completo Verificado no Ar (${liveSites.length} subdomínios *.toolspace.com.br)`,
    `### Produtos & Apps (${productSites.length})`,
    ...productSites.map(
      (site) => `- ${site.name}: ${site.url} — ${site.description}`,
    ),
    "",
    `### Verticais Especializadas & 3D (${verticalSites.length})`,
    ...verticalSites.map(
      (site) => `- ${site.name}: ${site.url} — ${site.description}`,
    ),
    "",
    `### Hubs Temáticos & Atalhos (${hubSites.length})`,
    ...hubSites.map(
      (site) => `- ${site.name}: ${site.url} — ${site.description}`,
    ),
    "",
    `## Estudos de Caso em Portfólio (${projects.length} projetos)`,
    ...projects.map(
      (project) =>
        `- ${project.name} (${project.role}, status: ${project.status}${project.status === "live" ? `, produção: ${project.url}` : ""}): ${toCanonicalUrl(`/projetos/${project.slug}`)} — ${project.description} [${project.stack.join(", ")}]`,
    ),
    "",
    "## Serviços e Projetos Sob Medida (Opcional / Consultoria)",
    ...services.map(
      (service) =>
        `- ${service.name}: ${toCanonicalUrl(`/servicos/${service.slug}`)} — ${service.description}`,
    ),
    "",
    "## Guias e Artigos Publicados",
    ...articles.map(
      (article) =>
        `- ${article.title}: ${toCanonicalUrl(`/blog/${article.slug}`)} — ${article.description}`,
    ),
    "",
    "## Perguntas Frequentes (Projetos & Consultoria)",
    ...faqs.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    "## Contato Direto & Perfis Oficiais",
    `- Currículo / CV: ${toCanonicalUrl("/curriculo")}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Repositório do portfólio: ${profile.githubRepo}`,
    `- Repositório Aura UI MCP: https://github.com/Adilson2902/aura-ui-mcp`,
    `- E-mail: ${profile.email}`,
    `- E-mail profissional: ${profile.professionalEmail}`,
    `- WhatsApp: ${profile.whatsapp}`,
    `- Simulador de escopo (Serviços): ${toCanonicalUrl("/servicos")}#solutions`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
