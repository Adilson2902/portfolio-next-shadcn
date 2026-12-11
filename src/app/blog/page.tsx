import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail, Rss } from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { BlogCatalog } from "@/components/BlogCatalog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { articles } from "@/lib/articles";
import { profile } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  defaultOgImage,
  toCanonicalUrl,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Guias & Artigos Técnicos | Web 3D, Next.js, SEO/GEO e IA",
  description:
    "Artigos técnicos de Adilson Adriano sobre arquitetura Next.js, performance WebGL/Three.js no mobile, SEO/GEO, ferramentas online e engenharia assistida por IA.",
  alternates: {
    canonical: "/blog/",
    types: { "application/rss+xml": `${profile.site}/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: toCanonicalUrl("/blog"),
    title: "Guias & Artigos Técnicos | Adilson Adriano",
    description:
      "Notas de engenharia sobre Web 3D com Three.js, performance em Next.js, SEO/GEO, ferramentas online e desenvolvimento com IA.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guias & Artigos Técnicos | Adilson Adriano",
    description:
      "Guias práticos sobre arquitetura Next.js, WebGL 3D no celular, SEO/GEO e engenharia com IA.",
    images: [OG_IMAGE_URL],
  },
};

export default function BlogPage() {
  const blogUrl = toCanonicalUrl("/blog");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${blogUrl}#page`,
        url: blogUrl,
        name: "Guias & Artigos Técnicos | Adilson Adriano",
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        url: blogUrl,
        name: "Blog & Arquitetura Digital — Adilson Adriano",
        inLanguage: "pt-BR",
        author: { "@id": `${SITE_URL}/#person` },
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          url: toCanonicalUrl(`/blog/${article.slug}`),
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Guias & Artigos", path: "/blog" },
      ]),
    ],
  };

  return (
    <div className="section-shell blog-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Guias & Artigos", path: "/blog" },
        ]}
      />

      <div className="blog-topbar">
        <span className="blog-topbar-pill">
          {articles.length} guias técnicos &amp; estratégicos
        </span>
        <a href="/feed.xml" className="blog-back-link">
          <Rss size={14} aria-hidden="true" />
          <span>Feed RSS</span>
        </a>
      </div>

      <header className="blog-hero">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Notas de Engenharia &amp; Arquitetura
        </p>
        <h1>
          Decisões técnicas em produção,
          <span> Web 3D, SEO e produtos escaláveis.</span>
        </h1>
        <p className="blog-hero-lead">
          Guias práticos baseados na arquitetura do Toolspace (+400 ferramentas
          no ar), do design system Aura UI e de aplicações modernas em Next.js,
          TypeScript, Three.js e fluxo assistido por IA.
        </p>
      </header>

      <BlogCatalog articles={articles} />

      <section className="detail-section" aria-labelledby="blog-hubs-title">
        <h2 id="blog-hubs-title">Explore também no portfólio</h2>
        <div className="detail-chip-links">
          <Link href="/curriculo">
            <span>Currículo / CV (Web + PDF)</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/projetos">
            <span>Estudos de Caso &amp; Arquitetura</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/#studio-3d">
            <span>Estúdio 3D Interativo</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/servicos">
            <span>Catálogo de Serviços &amp; Consultoria</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Recrutamento &amp; Projetos</p>
        <h2>Quer conhecer minha trajetória técnica ou conversar sobre uma oportunidade?</h2>
        <p>
          Acesse o currículo estruturado para vagas Front-end / Full-Stack ou
          entre em contato direto para entrevistas, consultoria ou projetos.
        </p>
        <div className="actions">
          <Link className="button primary" href="/curriculo">
            <FileText size={16} aria-hidden="true" />
            <span>Ver Currículo / CV</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link className="button secondary" href="/#contact">
            <Mail size={16} aria-hidden="true" />
            <span>Entrar em contato</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>
    </div>
  );
}
