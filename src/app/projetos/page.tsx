import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  FileText,
  Globe,
  Mail,
} from "lucide-react";
import { Card3D, Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectPreview3D } from "@/components/Projects/ProjectPreview3D";
import { TechIcon } from "@/components/TechIcon";
import {
  getLiveProjects,
  getSubdomainHost,
  liveSites,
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

const LIVE_PROJECTS_COUNT = getLiveProjects().length;

export const metadata: Metadata = {
  title: `Projetos & Estudos de Caso (${projects.length}) | Engenharia Web, Rust, Mobile & 3D`,
  description: `18 estudos de caso de Adilson Adriano: ${LIVE_PROJECTS_COUNT} produtos e verticais ativos em subdomínios *.toolspace.com.br (Toolspace, Aura UI, toolspaceDev em Rust, Valen Rush 3D, VidaSim, Sintonia, FIPE 3D, Fitness 3D, Medicina IA, ENEM, Residência, Crédito, Energia, MEI) + 4 estudos arquiteturais.`,
  alternates: { canonical: "/projetos/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: toCanonicalUrl("/projetos"),
    title: "Projetos & Estudos de Caso | Adilson Adriano",
    description:
      "Problema, decisões de arquitetura, escopo verificável e stack de 14 produtos/verticais em produção no ecossistema Toolspace + 4 estudos arquiteturais web e mobile.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projetos & Estudos de Caso | Adilson Adriano",
    description:
      "18 estudos de caso em produção e arquitetura documentada: Toolspace, Aura UI MCP, toolspaceDev (Rust), Valen Rush 3D, VidaSim e verticais especializadas.",
    images: [OG_IMAGE_URL],
  },
};

export default function ProjectsHubPage() {
  const pausedCount = projects.length - LIVE_PROJECTS_COUNT;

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
          {projects.length} Projetos · {LIVE_PROJECTS_COUNT} Subdomínios em
          Produção · {liveSites.length} Endereços no Ecossistema
        </p>
        <h1>
          Sistemas em produção e{" "}
          <span>arquiteturas documentadas.</span>
        </h1>
        <p className="blog-hero-lead">
          Cada estudo detalha problema, papel de engenharia, decisões de
          arquitetura, stack e escopo verificável — começando pelos 6 produtos
          principais no ar (Toolspace, Aura UI, toolspaceDev em Rust, Valen Rush
          3D, VidaSim e Sintonia), seguindo pelas 8 verticais especializadas
          (FIPE 3D, Fitness 3D, Medicina IA, ENEM, Residência, Crédito, Energia
          e MEI) e finalizando nos {pausedCount} estudos arquiteturais web e
          mobile.
        </p>
      </header>

      <div className="project-grid">
        {projects.map((p) => {
          const host = getSubdomainHost(p.url);

          return (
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
                      {p.status === "live" ? "Em produção" : "Estudo / Pausado"}
                    </span>
                  </div>
                </div>
                <p className="project-niche">{p.role}</p>
                <h2>
                  <Link href={`/projetos/${p.slug}`}>{p.name}</Link>
                </h2>
                {p.status === "live" ? (
                  <p style={{ margin: "-4px 0 12px" }}>
                    <a
                      href={p.url}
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
                        textAlign: "left",
                      }}
                    >
                      <Globe size={11} aria-hidden="true" />
                      <span>{host}</span>
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </p>
                ) : null}
                <p className="project-description">{p.description}</p>

                <ul
                  className="service-deliverables"
                  aria-label={`Destaques verificáveis de ${p.name}`}
                >
                  {p.verifiableHighlights.slice(0, 2).map((highlight) => (
                    <li key={highlight}>
                      <Check size={14} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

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
                      Abrir {p.name}
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : (
                    <span className="project-link paused">
                      Arquitetura documentada
                    </span>
                  )}
                  {p.repoUrl ? (
                    <a
                      className="project-link"
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={15} aria-hidden="true" />
                      <span>Código</span>
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </Card3D>
          );
        })}
      </div>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Recrutamento &amp; Engenharia</p>
        <h2>Avaliando meu perfil para uma vaga ou projeto técnico?</h2>
        <p>
          Confira o currículo completo em formato web/PDF com todos os{" "}
          {liveSites.length} subdomínios ativos, explore o repositório público
          deste portfólio ou inicie uma conversa direta.
        </p>
        <div className="actions">
          <Link className="button primary" href="/curriculo">
            <FileText size={16} aria-hidden="true" />
            <span>Ver Currículo / CV</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            className="button secondary"
            href={profile.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={16} aria-hidden="true" />
            <span>Código deste portfólio</span>
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link className="button secondary" href="/#contact">
            <Mail size={16} aria-hidden="true" />
            <span>Entrar em contato</span>
          </Link>
        </div>
      </Spotlight>
    </div>
  );
}
