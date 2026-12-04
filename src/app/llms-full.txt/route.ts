import { articles } from "@/lib/articles";
import { faqs, liveSites, profile, projects } from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${profile.name} — Referência Técnica Completa (llms-full.txt)`,
    "",
    `> Site oficial: ${toCanonicalUrl("/")}`,
    `> Portfólio e estúdio de desenvolvimento web, interfaces 3D em Three.js/WebGL, calculadoras online, micro-SaaS, sistemas web e aplicativos React Native.`,
    "",
    "## Perfil & Canais Oficiais",
    `- Nome: ${profile.name}`,
    `- Site: ${toCanonicalUrl("/")}`,
    `- WhatsApp: ${profile.whatsapp}`,
    `- E-mail: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Repositório do portfólio: ${profile.githubRepo}`,
    `- Sitemap: ${profile.site}/sitemap.xml`,
    `- Feed RSS: ${profile.site}/feed.xml`,
    "",
    "## Serviços Detalhados",
  ];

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

  lines.push("## Estudos de Caso & Projetos");
  for (const project of projects) {
    lines.push(
      `### ${project.name} (${project.nicheLabel})`,
      `- Estudo de caso: ${toCanonicalUrl(`/projetos/${project.slug}`)}`,
      project.status === "live"
        ? `- URL do projeto: ${project.url} (status: ${project.status})`
        : "- Status: modelo adaptável (deploy pausado — ver estudo de caso e prévia 3D no link acima)",
      `- Descrição: ${project.description}`,
      `- Desafio: ${project.challenge}`,
      `- Entrega: ${project.delivery}`,
      `- Stack: ${project.stack.join(", ")}`,
      `- Proposta comercial: ${project.commercialPitch}`,
      "",
    );
  }

  lines.push("## Ecossistema Verificado no Ar");
  for (const site of liveSites) {
    lines.push(`- ${site.name}: ${site.url} — ${site.description}`);
  }
  lines.push("");

  lines.push("## Guias & Artigos Publicados");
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

  lines.push("## Perguntas Frequentes Gerais");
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
