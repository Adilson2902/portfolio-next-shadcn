import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Rss } from "lucide-react";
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
  title: "Guias & Artigos | Sites 3D, SEO, Ferramentas Online e IA",
  description:
    "Artigos práticos de Adilson Adriano sobre SEO e GEO para empresas, sites 3D em Three.js, custos de desenvolvimento, Next.js vs WordPress e engenharia rápida com IA.",
  alternates: {
    canonical: "/blog/",
    types: { "application/rss+xml": `${profile.site}/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: toCanonicalUrl("/blog"),
    title: "Guias & Artigos | Adilson Adriano",
    description:
      "Estratégias reais de SEO, GEO, desenvolvimento com IA, web 3D e ferramentas online para atrair clientes e criar produtos digitais.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guias & Artigos | Adilson Adriano",
    description:
      "Guias práticos sobre SEO, sites 3D em Three.js, calculadoras online e entrega rápida com Cursor, Claude e GPT.",
    images: [OG_IMAGE_URL],
  },
};

export default function BlogPage() {
  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    "Olá, Adilson! Li os guias do seu blog e quero conversar sobre um projeto para o meu negócio.",
  )}`;

  const blogUrl = toCanonicalUrl("/blog");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${blogUrl}#page`,
        url: blogUrl,
        name: "Guias & Artigos | Adilson Adriano",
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
          Blog &amp; Arquitetura Digital
        </p>
        <h1>
          Conteúdo para atrair clientes,
          <span> escalar ferramentas e entregar rápido.</span>
        </h1>
        <p className="blog-hero-lead">
          Notas práticas baseadas na construção do Toolspace (+400 ferramentas no
          ar), do Aura UI e de projetos comerciais com Next.js, Three.js, Cursor,
          Claude e ChatGPT.
        </p>
      </header>

      <BlogCatalog articles={articles} />

      <section className="detail-section" aria-labelledby="blog-hubs-title">
        <h2 id="blog-hubs-title">Explore também no portfólio</h2>
        <div className="detail-chip-links">
          <Link href="/servicos">
            <span>Catálogo completo de Serviços</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/servicos/sites-3d-interativos-threejs">
            <span>Sites &amp; Portfólios 3D (Three.js)</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/projetos">
            <span>Estudos de Caso &amp; Modelos</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/#studio-3d">
            <span>Estúdio 3D Interativo</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Aplicar no seu projeto</p>
        <h2>Quer tirar um site, ferramenta ou sistema do papel?</h2>
        <p>
          Simule o escopo ideal em 30 segundos ou envie uma mensagem direta para
          discutirmos a melhor solução para o seu momento.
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
          <Link className="button secondary" href="/#solutions">
            <span>Abrir Simulador de Projeto</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>
    </div>
  );
}
