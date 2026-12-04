import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Card3D, Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectPreview3D } from "@/components/Projects/ProjectPreview3D";
import { TechIcon } from "@/components/TechIcon";
import { profile, projects } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  defaultOgImage,
  toCanonicalUrl,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projetos & Estudos de Caso | Sites, SaaS, Sistemas & 3D",
  description:
    "Explore os estudos de caso de Adilson Adriano: Toolspace (+400 ferramentas), Aura UI, Sintonia em tempo real e modelos comerciais para negócios.",
  alternates: { canonical: "/projetos/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: toCanonicalUrl("/projetos"),
    title: "Projetos & Estudos de Caso | Adilson Adriano",
    description:
      "Arquitetura, desafios e entregas reais de plataformas SaaS, design systems 3D, sistemas web e apps mobile.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projetos & Estudos de Caso | Adilson Adriano",
    description:
      "Estudos de caso de plataformas web, sistemas sob medida, ferramentas online e interfaces 3D.",
    images: [OG_IMAGE_URL],
  },
};

export default function ProjectsHubPage() {
  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    "Olá, Adilson! Vi seus estudos de caso no portfólio e quero conversar sobre um projeto para o meu negócio.",
  )}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${toCanonicalUrl("/projetos")}#page`,
        url: toCanonicalUrl("/projetos"),
        name: "Projetos e Estudos de Caso | Adilson Adriano",
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "ItemList",
        name: "Estudos de caso",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: toCanonicalUrl(`/projetos/${project.slug}`),
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Projetos", path: "/projetos" },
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
        ]}
      />

      <header className="blog-hero">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Estudos de Caso &amp; Modelos
        </p>
        <h1>
          Produtos em produção e{" "}
          <span>estruturas prontas para adaptar.</span>
        </h1>
        <p className="blog-hero-lead">
          Veja o desafio, as decisões técnicas, a stack e as possibilidades de
          adaptação de cada projeto construído no ecossistema Toolspace e em
          frentes comerciais.
        </p>
      </header>

      <div className="project-grid">
        {projects.map((p) => (
          <Card3D
            key={p.slug}
            maxTilt={8}
            scale={1.015}
            className="project-card-wrap"
          >
            <article
              className="project-card"
              style={{ "--project-accent": p.accent } as CSSProperties}
            >
              <ProjectPreview3D project={p} />
              <div className="project-top">
                <span className="project-number" aria-hidden="true">
                  {p.number}
                </span>
                <div className="project-badges">
                  <span className="project-category">{p.category}</span>
                  <span className={`status-badge ${p.status}`}>
                    {p.status === "live" ? "No ar" : "Pausado"}
                  </span>
                </div>
              </div>
              <p className="project-niche">{p.nicheLabel}</p>
              <h2>
                <Link href={`/projetos/${p.slug}`}>{p.name}</Link>
              </h2>
              <p className="project-description">{p.description}</p>
              <p className="project-commercial-pitch">{p.commercialPitch}</p>

              <ul className="tags" aria-label={`Tecnologias de ${p.name}`}>
                {p.stack.map((t) => (
                  <li key={t}>
                    <TechIcon name={t} size={14} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="project-footer">
                <Link
                  href={`/projetos/${p.slug}`}
                  className="project-case-link"
                >
                  <span>Estudo de caso</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                {p.status === "live" ? (
                  <a
                    className="project-link"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visitar {p.name}
                    <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <span className="project-link paused">Deploy pausado</span>
                )}
              </div>
            </article>
          </Card3D>
        ))}
      </div>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Projeto sob medida</p>
        <h2>Quer adaptar uma dessas arquiteturas para sua empresa?</h2>
        <p>
          Explore o Estúdio 3D ou envie uma mensagem no WhatsApp para alinharmos
          escopo e prazos.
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
          <Link className="button secondary" href="/#studio-3d">
            <span>Abrir Estúdio 3D</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>
    </div>
  );
}
