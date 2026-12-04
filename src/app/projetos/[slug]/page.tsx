import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Layers,
  MessageCircle,
} from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Studio3D } from "@/components/Studio3D";
import { TechIcon } from "@/components/TechIcon";
import { articles } from "@/lib/articles";
import { getProjectBySlug, profile, projects } from "@/lib/portfolio";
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

  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    `Olá, Adilson! Li o estudo de caso de ${project.name} (${project.nicheLabel}) e quero conversar sobre um projeto nesse estilo.`,
  )}`;

  const caseUrl = toCanonicalUrl(`/projetos/${project.slug}`);
  const appCategory =
    project.previewType === "design-system"
      ? "DeveloperApplication"
      : project.previewType === "dashboard" ||
          project.previewType === "booking"
        ? "BusinessApplication"
        : "WebApplication";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${caseUrl}#app`,
        name: project.name,
        applicationCategory: appCategory,
        operatingSystem: project.stack.some((s) =>
          /React Native|Expo/i.test(s),
        )
          ? "Web, Android, iOS"
          : "Web",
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
          <span className="project-category">{project.category}</span>
          <span className={`status-badge ${project.status}`}>
            {project.status === "live" ? "No ar" : "Modelo / Pausado"}
          </span>
        </div>
      </div>

      <header className="service-detail-hero">
        <p className="project-niche">{project.nicheLabel}</p>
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
              <span>Visitar {project.name} no ar</span>
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          ) : null}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={project.status === "live" ? "button secondary" : "button primary"}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Quero algo nesse estilo</span>
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link href="/#solutions" className="button secondary">
            <span>Simular escopo em 30s</span>
          </Link>
        </div>
      </header>

      <div className="case-study-studio-wrap">
        <Studio3D lockedProjectSlug={project.slug} />
      </div>

      <div className="service-detail-columns">
        <section className="detail-panel" aria-labelledby="challenge-title">
          <h2 id="challenge-title">O desafio</h2>
          <p>{project.challenge}</p>
        </section>

        <section className="detail-panel" aria-labelledby="delivery-title">
          <h2 id="delivery-title">O que foi desenvolvido</h2>
          <p>{project.delivery}</p>
        </section>
      </div>

      <div className="service-detail-columns">
        <section className="detail-panel" aria-labelledby="features-title">
          <h2 id="features-title">Principais entregas</h2>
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
          <h2 id="arch-title">Destaques de arquitetura</h2>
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
        <p className="eyebrow">Adaptação comercial</p>
        <h2>Como aplicar isso no seu negócio</h2>
        <p>{project.commercialPitch}</p>
        <div className="actions">
          <a
            className="button primary"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Orçar projeto similar no WhatsApp</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link className="button secondary" href="/#solutions">
            <span>Montar escopo no simulador</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>

      {relatedServices.length > 0 ? (
        <section className="detail-section" aria-labelledby="case-services-title">
          <h2 id="case-services-title">Serviços relacionados</h2>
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

      {relatedArticles.length > 0 ? (
        <section className="detail-section" aria-labelledby="case-articles-title">
          <h2 id="case-articles-title">Artigos relacionados</h2>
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
