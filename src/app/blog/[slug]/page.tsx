import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  FileText,
  Lightbulb,
  ListOrdered,
  Mail,
  Tag,
} from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TechIcon } from "@/components/TechIcon";
import { articles, getArticleBySlug, getArticleWordCount } from "@/lib/articles";
import { profile, projects } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  defaultOgImage,
  formatDatePtBr,
  toCanonicalUrl,
} from "@/lib/seo";
import { services } from "@/lib/services";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

function toSectionId(heading: string, index: number): string {
  const slug = heading
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || `secao-${index + 1}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Artigo não encontrado",
    };
  }

  return {
    title: article.seoTitle,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: `/blog/${article.slug}/` },
    openGraph: {
      title: article.seoTitle,
      description: article.description,
      type: "article",
      locale: "pt_BR",
      url: toCanonicalUrl(`/blog/${article.slug}`),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [profile.name],
      tags: article.keywords,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.description,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);
  const relatedServices = services.filter((s) =>
    article.relatedServiceSlugs.includes(s.slug),
  );
  const relatedProjects = projects.filter((p) =>
    article.relatedProjectSlugs.includes(p.slug),
  );

  const articleUrl = toCanonicalUrl(`/blog/${article.slug}`);
  const wordCount = getArticleWordCount(article);

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: article.title,
        description: article.description,
        image: OG_IMAGE_URL,
        inLanguage: "pt-BR",
        articleSection: article.category,
        wordCount,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: articleUrl,
        keywords: article.keywords.join(", "),
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Guias & Artigos", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
      ]),
      ...(article.faqs.length > 0
        ? [buildFaqJsonLd(article.faqs, `${articleUrl}#faq`)]
        : []),
    ],
  };

  return (
    <div className="section-shell article-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
      />

      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Guias & Artigos", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ]}
      />

      <div className="blog-topbar">
        <Link href="/blog" className="blog-back-link">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Todos os artigos</span>
        </Link>
        <Link href="/curriculo" className="blog-back-link">
          <span>Ver currículo / CV</span>
        </Link>
      </div>

      <article className="article-container">
        <header className="article-header">
          <div className="insight-card-meta">
            <span className="insight-category">{article.category}</span>
            <div className="blog-card-dates">
              <span>
                <Calendar size={13} aria-hidden="true" />
                {formatDatePtBr(article.publishedAt)}
              </span>
              <span>
                <Clock size={13} aria-hidden="true" />
                {article.readTime} de leitura
              </span>
            </div>
          </div>

          <h1>{article.title}</h1>
          <p className="article-description">{article.description}</p>

          <ul className="tags article-stack" aria-label="Tecnologias relacionadas">
            {article.stack.map((tech) => (
              <li key={tech}>
                <TechIcon name={tech} size={14} />
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </header>

        <aside className="article-takeaway" aria-label="Resumo estratégico">
          <div className="article-takeaway-head">
            <Lightbulb size={16} aria-hidden="true" />
            <span>Em resumo</span>
          </div>
          <p>{article.takeaway}</p>
        </aside>

        <nav className="article-toc" aria-label="Sumário do artigo">
          <p className="article-toc-title">
            <ListOrdered size={14} aria-hidden="true" />
            <span>Neste guia</span>
          </p>
          <ol>
            {article.sections.map((section, idx) => (
              <li key={section.heading}>
                <a href={`#${toSectionId(section.heading, idx)}`}>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="article-prose">
          {article.sections.map((section, idx) => {
            const sectionId = toSectionId(section.heading, idx);
            return (
              <section
                key={section.heading}
                id={sectionId}
                className="article-section"
              >
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            );
          })}
        </div>

        {article.faqs.length > 0 ? (
          <section className="article-faq" aria-labelledby="article-faq-title">
            <h2 id="article-faq-title">Perguntas frequentes sobre o tema</h2>
            <div className="faq-list">
              {article.faqs.map((faq) => (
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
        ) : null}

        <footer className="article-footer-tags">
          {article.keywords.map((keyword) => (
            <span key={keyword} className="article-keyword-chip">
              <Tag size={12} aria-hidden="true" />
              {keyword}
            </span>
          ))}
        </footer>
      </article>

      {relatedServices.length > 0 || relatedProjects.length > 0 ? (
        <section
          className="article-related"
          aria-labelledby="article-solutions-heading"
        >
          <h2 id="article-solutions-heading">
            Projetos &amp; serviços relacionados
          </h2>
          <div className="detail-chip-links">
            {relatedProjects.map((project) => (
              <Link key={project.slug} href={`/projetos/${project.slug}`}>
                <span>Estudo de caso: {project.name}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ))}
            {relatedServices.map((service) => (
              <Link key={service.slug} href={`/servicos/${service.slug}`}>
                <span>Serviço: {service.shortTitle}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Próximo passo</p>
        <h2>Quer explorar projetos reais ou conversar sobre uma vaga ou projeto?</h2>
        <p>
          Consulte meu currículo completo, navegue pelos estudos de caso em
          produção ou envie uma mensagem direta.
        </p>
        <div className="actions">
          <Link className="button primary" href="/curriculo">
            <FileText size={16} aria-hidden="true" />
            <span>Abrir Currículo / CV</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link className="button secondary" href="/#contact">
            <Mail size={16} aria-hidden="true" />
            <span>Entrar em contato</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link className="button secondary" href="/projetos">
            <span>Ver estudos de caso</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>

      <section className="article-related" aria-labelledby="related-heading">
        <h2 id="related-heading">Continue explorando</h2>
        <div className="article-related-grid">
          {relatedArticles.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="article-related-card"
            >
              <span className="insight-category">{item.category}</span>
              <h3>{item.title}</h3>
              <span className="insight-read-link">
                <span>Ler guia</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
