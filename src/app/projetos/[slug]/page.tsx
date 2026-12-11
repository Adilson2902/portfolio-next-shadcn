import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  FileText,
  Globe,
  Layers,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Studio3D } from "@/components/Studio3D";
import { TechIcon } from "@/components/TechIcon";
import { articles } from "@/lib/articles";
import {
  getProjectBySlug,
  getSubdomainHost,
  profile,
  projects,
} from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  defaultOgImage,
  toCanonicalUrl,
} from "@/lib/seo";
import { services } from "@/lib/services";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  return {
    title: project.seoTitle,
    description: project.metaDescription,
    keywords: project.keywords,
    alternates: { canonical: `/projetos/${project.slug}/` },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: toCanonicalUrl(`/projetos/${project.slug}`),
      title: project.seoTitle,
      description: project.metaDescription,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.metaDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];

  const relatedServices = services.filter((s) =>
    project.relatedServiceSlugs.includes(s.slug),
  );
  const relatedArticles = articles.filter((a) =>
    project.relatedArticleSlugs.includes(a.slug),
  );

  const caseUrl = toCanonicalUrl(`/projetos/${project.slug}`);
  const subdomainHost = getSubdomainHost(project.url);
  const appCategory =
    project.previewType === "design-system" || project.previewType === "ide"
      ? "DeveloperApplication"
      : project.previewType === "game3d"
        ? "GameApplication"
        : project.previewType === "dashboard" ||
            project.previewType === "booking"
          ? "BusinessApplication"
          : "WebApplication";

  const operatingSystem = project.stack.includes("Rust")
    ? "Windows, macOS, Linux, Web"
    : project.stack.some((s) => /React Native|Expo/i.test(s))
      ? "Web, Android, iOS"
      : "Web";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${caseUrl}#app`,
        name: project.name,
        applicationCategory: appCategory,
        operatingSystem,
        description: project.metaDescription,
        url: project.status === "live" ? project.url : caseUrl,
        mainEntityOfPage: caseUrl,
        author: { "@id": `${SITE_URL}/#person` },
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Projetos", path: "/projetos" },
        { name: project.name, path: `/projetos/${project.slug}` },
      ]),
    ],
  };

  return (
    <div className="section-shell hub-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Projetos", path: "/projetos" },
          { name: project.name, path: `/projetos/${project.slug}` },
        ]}
      />

      <div className="blog-topbar">
        <Link href="/projetos" className="blog-back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Todos os projetos</span>
        </Link>
        <div className="project-badges">
          {project.status === "live" ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-category"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#a5f3fc",
                borderColor: "rgba(34, 211, 238, 0.34)",
                background: "rgba(6, 182, 212, 0.1)",
                textDecoration: "none",
              }}
            >
              <Globe size={11} aria-hidden="true" />
              <span>{subdomainHost}</span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          ) : null}
          <span className="project-category">{project.category}</span>
          <span className={`status-badge ${project.status}`}>
            {project.status === "live"
              ? "Em produção"
              : "Estudo arquitetural"}
          </span>
        </div>
      </div>

      <header className="service-detail-hero">
        <p className="project-niche">
          {project.nicheLabel} · {project.role}
        </p>
        <h1>{project.name}</h1>
        <p className="article-description">{project.description}</p>

        <ul className="tags" aria-label={`Stack de ${project.name}`}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <TechIcon name={tech} size={14} />
              <span>{tech}</span>
            </li>
          ))}
        </ul>

        <div className="actions">
          {project.status === "live" ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="button primary"
            >
              <span>Abrir {project.name} em produção</span>
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button secondary"
            >
              <Code2 size={16} aria-hidden="true" />
              <span>Ver código no GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          ) : null}
          <Link
            href="/curriculo"
            className={
              project.status === "live" ? "button secondary" : "button primary"
            }
          >
            <FileText size={16} aria-hidden="true" />
            <span>Ver Currículo / CV</span>
          </Link>
          <Link href="/#contact" className="button secondary">
            <Mail size={16} aria-hidden="true" />
            <span>Entrar em contato</span>
          </Link>
        </div>
      </header>

      <div className="case-study-studio-wrap">
        <Studio3D lockedProjectSlug={project.slug} />
      </div>

      <div className="service-detail-columns">
        <section className="detail-panel" aria-labelledby="challenge-title">
          <h2 id="challenge-title">Problema &amp; contexto</h2>
          <p>{project.challenge}</p>
        </section>

        <section className="detail-panel" aria-labelledby="delivery-title">
          <h2 id="delivery-title">Solução entregue</h2>
          <p>{project.delivery}</p>
        </section>
      </div>

      <div className="service-detail-columns">
        <section className="detail-panel" aria-labelledby="decisions-title">
          <h2 id="decisions-title">Decisões de arquitetura</h2>
          <ul className="service-deliverables">
            {project.architectureDecisions.map((item) => (
              <li key={item}>
                <Layers size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="detail-panel" aria-labelledby="highlights-title">
          <h2 id="highlights-title">Escopo verificável</h2>
          <ul className="service-deliverables">
            {project.verifiableHighlights.map((item) => (
              <li key={item}>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="service-detail-columns">
        <section className="detail-panel" aria-labelledby="features-title">
          <h2 id="features-title">Principais entregas funcionais</h2>
          <ul className="service-deliverables">
            {project.features.map((item) => (
              <li key={item}>
                <Check size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="detail-panel" aria-labelledby="arch-title">
          <h2 id="arch-title">Fundamentos técnicos</h2>
          <ul className="service-deliverables">
            {project.architectureHighlights.map((item) => (
              <li key={item}>
                <Layers size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Recrutamento &amp; Contato Técnico</p>
        <h2>Quer aprofundar essa arquitetura em uma entrevista ou conversa técnica?</h2>
        <p>{project.commercialPitch}</p>
        <div className="actions">
          <Link className="button primary" href="/curriculo">
            <FileText size={16} aria-hidden="true" />
            <span>Abrir Currículo / CV</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            className="button secondary"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a
            className="button secondary"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={15} aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link className="button secondary" href="/#contact">
            <Mail size={15} aria-hidden="true" />
            <span>Entrar em contato</span>
          </Link>
        </div>
      </Spotlight>

      {relatedArticles.length > 0 ? (
        <section className="detail-section" aria-labelledby="case-articles-title">
          <h2 id="case-articles-title">Artigos técnicos relacionados</h2>
          <div className="article-related-grid">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="article-related-card"
              >
                <span className="insight-category">{article.category}</span>
                <h3>{article.title}</h3>
                <span className="insight-read-link">
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Ler guia</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {relatedServices.length > 0 ? (
        <section className="detail-section" aria-labelledby="case-services-title">
          <h2 id="case-services-title">Frentes relacionadas em serviços</h2>
          <div className="detail-chip-links">
            {relatedServices.map((service) => (
              <Link key={service.slug} href={`/servicos/${service.slug}`}>
                <span>{service.shortTitle}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <nav className="case-study-pager" aria-label="Navegação entre projetos">
        <Link href={`/projetos/${prevProject.slug}`} className="case-pager-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>
            <small>Projeto anterior</small>
            <strong>{prevProject.name}</strong>
          </span>
        </Link>
        <Link
          href={`/projetos/${nextProject.slug}`}
          className="case-pager-link is-next"
        >
          <span>
            <small>Próximo projeto</small>
            <strong>{nextProject.name}</strong>
          </span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
