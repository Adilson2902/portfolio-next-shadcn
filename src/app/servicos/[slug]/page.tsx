import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Box,
  Calculator,
  Check,
  Globe,
  Layers,
  MessageCircle,
  PanelsTopLeft,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TechIcon } from "@/components/TechIcon";
import { articles } from "@/lib/articles";
import { profile, projects } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  defaultOgImage,
  toCanonicalUrl,
} from "@/lib/seo";
import {
  getServiceBySlug,
  services,
  type ServiceIconId,
} from "@/lib/services";

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  globe: Globe,
  box: Box,
  calculator: Calculator,
  panels: PanelsTopLeft,
  bot: Bot,
  smartphone: Smartphone,
  layers: Layers,
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Serviço não encontrado" };
  }

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: `/servicos/${service.slug}/` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: toCanonicalUrl(`/servicos/${service.slug}`),
      title: service.seoTitle,
      description: service.metaDescription,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.metaDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = SERVICE_ICONS[service.iconId];
  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug),
  );
  const relatedArticles = articles.filter((a) =>
    service.relatedArticleSlugs.includes(a.slug),
  );
  const otherServices = services.filter((s) => s.slug !== service.slug);
  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    service.whatsappText,
  )}`;
  const serviceUrl = toCanonicalUrl(`/servicos/${service.slug}`);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        name: service.name,
        serviceType: service.shortTitle,
        description: service.metaDescription,
        url: serviceUrl,
        areaServed: { "@type": "Country", name: "Brasil" },
        provider: { "@id": `${SITE_URL}/#person` },
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Serviços", path: "/servicos" },
        { name: service.shortTitle, path: `/servicos/${service.slug}` },
      ]),
      buildFaqJsonLd(service.faqs, `${serviceUrl}#faq`),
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
          { name: "Serviços", path: "/servicos" },
          { name: service.shortTitle, path: `/servicos/${service.slug}` },
        ]}
      />

      <div className="blog-topbar">
        <Link href="/servicos" className="blog-back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Todos os serviços</span>
        </Link>
        <span className="blog-topbar-pill">{service.badge}</span>
      </div>

      <header className="service-detail-hero">
        <div className="service-detail-icon" aria-hidden="true">
          <Icon size={26} />
        </div>
        <h1>{service.name}</h1>
        <p className="article-description">{service.longDescription}</p>

        <ul className="tags" aria-label="Destaques do serviço">
          {service.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="button primary"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Solicitar orçamento no WhatsApp</span>
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link href="/#solutions" className="button secondary">
            <span>Simular escopo em 30s</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {service.slug === "sites-3d-interativos-threejs" ? (
            <Link href="/#studio-3d" className="button secondary">
              <Box size={15} aria-hidden="true" />
              <span>Abrir Estúdio 3D</span>
            </Link>
          ) : null}
        </div>
      </header>

      <div className="service-detail-columns">
        <section className="detail-panel" aria-labelledby="deliverables-title">
          <h2 id="deliverables-title">O que está incluído</h2>
          <ul className="service-deliverables">
            {service.deliverables.map((item) => (
              <li key={item}>
                <Check size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="detail-panel" aria-labelledby="ideal-for-title">
          <h2 id="ideal-for-title">Para quem faz mais sentido</h2>
          <ul className="service-deliverables">
            {service.idealFor.map((item) => (
              <li key={item}>
                <Sparkles size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="detail-section" aria-labelledby="process-title">
        <h2 id="process-title">Como funciona a entrega em 4 etapas</h2>
        <div className="detail-process-grid">
          {service.processSteps.map((step) => (
            <article key={step.step} className="detail-process-card">
              <span className="velocity-step-num">{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {relatedProjects.length > 0 ? (
        <section
          className="detail-section"
          aria-labelledby="related-projects-title"
        >
          <h2 id="related-projects-title">Projetos e modelos relacionados</h2>
          <div className="detail-related-grid">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projetos/${project.slug}`}
                className="detail-related-card"
              >
                <span className="insight-category">{project.nicheLabel}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="tags" aria-label={`Stack de ${project.name}`}>
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <TechIcon name={tech} size={13} />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
                <span className="insight-read-link">
                  <span>Ver estudo de caso</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {relatedArticles.length > 0 ? (
        <section
          className="detail-section"
          aria-labelledby="related-articles-title"
        >
          <h2 id="related-articles-title">Guias recomendados sobre este tema</h2>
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
                  <span>Ler artigo</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="detail-section" aria-labelledby="service-faq-title">
        <h2 id="service-faq-title">Dúvidas frequentes sobre este serviço</h2>
        <div className="faq-list">
          {service.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Próximo passo</p>
        <h2>Pronto para orçar {service.shortTitle}?</h2>
        <p>
          Envie uma mensagem no WhatsApp contando o objetivo do seu projeto para
          receber uma proposta clara de escopo e etapas.
        </p>
        <div className="actions">
          <a
            className="button primary"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Conversar no WhatsApp</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link className="button secondary" href="/servicos">
            <span>Explorar todos os serviços</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>

      <section className="detail-section" aria-labelledby="other-services-title">
        <h2 id="other-services-title">Outras frentes de atuação</h2>
        <div className="detail-chip-links">
          {otherServices.map((item) => (
            <Link key={item.slug} href={`/servicos/${item.slug}`}>
              <span>{item.shortTitle}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
