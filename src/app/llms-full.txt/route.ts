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

  const lines: string[] = [
    `# ${profile.name} — Referência Técnica Completa & Currículo (llms-full.txt)`,
    "",
    `> Site oficial: ${toCanonicalUrl("/")}`,
    `> Currículo / CV: ${toCanonicalUrl("/curriculo")}`,
    `> ${resume.headline}`,
    `> Ecossistema: ${liveSites.length} subdomínios HTTPS ativos em *.toolspace.com.br · ${projects.length} estudos de caso documentados.`,
    "",
    "## Perfil & Canais Oficiais",
    `- Nome: ${profile.name}`,
    `- Posicionamento: ${profile.role} (${profile.roleEn})`,
    `- Localização / Modelo: ${resume.locationLabel}`,
    `- Disponibilidade: ${resume.availabilityLabel}`,
    `- Site: ${toCanonicalUrl("/")}`,
    `- Currículo (Web + PDF ATS): ${toCanonicalUrl("/curriculo")}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Repositório do portfólio: ${profile.githubRepo}`,
    `- Repositório Aura UI MCP: https://github.com/Adilson2902/aura-ui-mcp`,
    `- E-mail: ${profile.email}`,
    `- E-mail profissional: ${profile.professionalEmail}`,
    `- WhatsApp: ${profile.whatsapp}`,
    `- Sitemap: ${profile.site}/sitemap.xml`,
    `- Feed RSS: ${profile.site}/feed.xml`,
    "",
    "## Currículo Estruturado (PT-BR & EN)",
    "### Resumo Profissional (PT-BR)",
    resume.summaryPt,
    "",
    "### Professional Summary (EN)",
    resume.summaryEn,
    "",
    "### Diferenciais de Engenharia",
    ...resume.coreDifferentialsPt.map((item) => `- ${item}`),
    "",
    "### Competências Técnicas por Categoria",
    ...resume.skillCategories.map(
      (cat) => `- ${cat.label}: ${cat.items.join(", ")}`,
    ),
    "",
    "### Trajetória & Marcos Verificáveis",
    ...resume.trajectoryHighlights.map(
      (item) =>
        `- ${item.period} — ${item.title}: ${item.summary} [${item.stack.join(", ")}]`,
    ),
    "",
    `## Estudos de Caso & Arquitetura de Projetos (${projects.length} projetos)`,
  ];

  for (const project of projects) {
    lines.push(
      `### ${project.number}. ${project.name} (${project.nicheLabel})`,
      `- Papel: ${project.role}`,
      `- Categoria: ${project.category}`,
      `- Estudo de caso: ${toCanonicalUrl(`/projetos/${project.slug}`)}`,
      project.status === "live"
        ? `- URL em produção: ${project.url} (status: ${project.status})`
        : "- Status: estudo arquitetural (deploy pausado — ver arquitetura e prévia 3D no link acima)",
      ...(project.repoUrl ? [`- Repositório: ${project.repoUrl}`] : []),
      `- Descrição: ${project.description}`,
      `- Desafio: ${project.challenge}`,
      `- Entrega: ${project.delivery}`,
      `- Destaques verificáveis: ${project.verifiableHighlights.join(" | ")}`,
      `- Decisões de arquitetura: ${project.architectureDecisions.join(" | ")}`,
      `- Stack: ${project.stack.join(", ")}`,
      "",
    );
  }

  lines.push(
    `## Ecossistema Completo Verificado no Ar (${liveSites.length} subdomínios HTTPS)`,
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
  );

  lines.push("## Serviços & Consultoria (Hub /servicos/)");
  for (const service of services) {
    lines.push(
      `### ${service.name}`,
      `- URL: ${toCanonicalUrl(`/servicos/${service.slug}`)}`,
      `- Categoria: ${service.badge}`,
      `- Resumo: ${service.longDescription}`,
      `- Entregas: ${service.deliverables.join(" | ")}`,
      `- Ideal para: ${service.idealFor.join(" | ")}`,
      "",
    );
  }

  lines.push("## Guias & Artigos Técnicos Publicados");
  for (const article of articles) {
    lines.push(
      `### ${article.title}`,
      `- URL: ${toCanonicalUrl(`/blog/${article.slug}`)}`,
      `- Categoria: ${article.category} · Publicado: ${article.publishedAt} · Atualizado: ${article.updatedAt}`,
      `- Resumo estratégico: ${article.takeaway}`,
      ...article.faqs.map((faq) => `- FAQ: ${faq.question} -> ${faq.answer}`),
      "",
    );
  }

  lines.push("## Perguntas Frequentes (Projetos & Consultoria)");
  for (const faq of faqs) {
    lines.push(`### ${faq.question}`, faq.answer, "");
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
