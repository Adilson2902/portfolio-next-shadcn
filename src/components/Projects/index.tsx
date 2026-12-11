"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  FileText,
  Globe,
} from "lucide-react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "motion/react";
import { Card3D, Spotlight } from "aura-ui-effects";
import { Button } from "aura-ui-components";
import { TechIcon } from "@/components/TechIcon";
import {
  getSubdomainHost,
  projects,
  resume,
  type Project,
} from "@/lib/portfolio";
import { ProjectPreview3D } from "./ProjectPreview3D";

type ProjectFilter =
  | "featured"
  | "live"
  | "3d-games"
  | "hubs-verticals"
  | "studies"
  | "all";

interface FilterOption {
  id: ProjectFilter;
  label: string;
  count: number;
}

const THREE_D_GAMES_SLUGS = new Set([
  "aura-ui",
  "valen-rush",
  "vidasim",
  "toolspace-fipe",
  "toolspace-fitness",
]);

const HUBS_VERTICALS_SLUGS = new Set([
  "toolspace",
  "toolspace-med",
  "toolspace-enem",
  "toolspace-residencia",
  "toolspace-credito",
  "toolspace-energia",
  "toolspace-mei",
]);

function matchesFilter(project: Project, filter: ProjectFilter): boolean {
  switch (filter) {
    case "featured":
      return Boolean(project.featured);
    case "live":
      return project.status === "live";
    case "3d-games":
      return THREE_D_GAMES_SLUGS.has(project.slug);
    case "hubs-verticals":
      return HUBS_VERTICALS_SLUGS.has(project.slug);
    case "studies":
      return project.status === "paused";
    case "all":
    default:
      return true;
  }
}

const FILTER_OPTIONS: FilterOption[] = [
  {
    id: "featured",
    label: "Destaques",
    count: projects.filter((p) => matchesFilter(p, "featured")).length,
  },
  {
    id: "live",
    label: "Em produção",
    count: projects.filter((p) => matchesFilter(p, "live")).length,
  },
  {
    id: "3d-games",
    label: "3D & Jogos",
    count: projects.filter((p) => matchesFilter(p, "3d-games")).length,
  },
  {
    id: "hubs-verticals",
    label: "Hubs & Verticais",
    count: projects.filter((p) => matchesFilter(p, "hubs-verticals")).length,
  },
  {
    id: "studies",
    label: "Estudos",
    count: projects.filter((p) => matchesFilter(p, "studies")).length,
  },
  { id: "all", label: "Todos", count: projects.length },
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("featured");
  const visibleProjects = projects.filter((p) => matchesFilter(p, filter));
  const showOpenSourceCard =
    filter === "featured" || filter === "live" || filter === "all";
  const openSourceNote = resume.portfolioProjectNote;

  return (
    <section
      id="projects"
      className="section-shell section-space"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Projetos &amp; Engenharia</p>
          <h2 id="projects-title">Código em produção, com contexto.</h2>
        </div>
        <div className="insights-heading-aside">
          <p>
            14 produtos e verticais ativos em subdomínios próprios + 4 estudos
            arquiteturais documentados — com papel de engenharia, decisões
            técnicas, stack e links verificáveis.
          </p>
          <Link href="/projetos" className="insights-all-link">
            <span>Explorar todos os {projects.length} estudos de caso</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className="project-filter-bar"
        role="group"
        aria-label="Filtrar projetos"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className={`project-filter-btn${isActive ? " active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setFilter(option.id)}
            >
              <span>{option.label}</span>
              <span className="project-filter-count">{option.count}</span>
            </button>
          );
        })}
      </div>

      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <div className="project-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((p) => {
                const liveHost =
                  p.status === "live" ? getSubdomainHost(p.url) : null;

                return (
                  <m.article
                    key={p.slug}
                    layout
                    className="project-motion-item"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Card3D
                      maxTilt={8}
                      scale={1.015}
                      className="project-card-wrap"
                    >
                      <div
                        className="project-card"
                        style={
                          { "--project-accent": p.accent } as CSSProperties
                        }
                      >
                        <ProjectPreview3D project={p} />
                        <div className="project-top">
                          <span className="project-number" aria-hidden="true">
                            {p.number}
                          </span>
                          <div className="project-badges">
                            <span className="project-category">
                              {p.category}
                            </span>
                            <span
                              className={`status-badge ${p.status}`}
                              aria-label={
                                p.status === "live"
                                  ? "Projeto em produção"
                                  : "Estudo arquitetural pausado"
                              }
                            >
                              {p.status === "live" ? "Em produção" : "Estudo"}
                            </span>
                          </div>
                        </div>
                        <p className="project-niche">{p.role}</p>
                        <h3>
                          <Link href={`/projetos/${p.slug}`}>{p.name}</Link>
                        </h3>
                        {liveHost ? (
                          <div className="project-subdomain-row">
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-subdomain-badge"
                            >
                              <Globe size={12} aria-hidden="true" />
                              <span>{liveHost}</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                              <span className="sr-only">
                                {" "}
                                (abre em nova aba)
                              </span>
                            </a>
                          </div>
                        ) : null}
                        <p className="project-description">{p.description}</p>
                        <ul
                          className="service-deliverables"
                          aria-label={`Destaques verificáveis de ${p.name}`}
                        >
                          {p.verifiableHighlights.slice(0, 2).map((item) => (
                            <li key={item}>
                              <Check size={14} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <ul
                          className="tags"
                          aria-label={`Tecnologias de ${p.name}`}
                        >
                          {p.stack.map((t) => (
                            <li key={t}>
                              <TechIcon name={t} size={14} />
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="project-footer">
                          <Link
                            className="project-case-link"
                            href={`/projetos/${p.slug}`}
                          >
                            Estudo de caso
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                          {p.status === "live" ? (
                            <a
                              className="project-link"
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Demo ao vivo
                              <ArrowUpRight size={17} aria-hidden="true" />
                              <span className="sr-only">
                                {" "}
                                de {p.name} (abre em nova aba)
                              </span>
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
                              Código
                              <span className="sr-only">
                                {" "}
                                de {p.name} (abre em nova aba)
                              </span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </Card3D>
                  </m.article>
                );
              })}
            </AnimatePresence>

            {showOpenSourceCard ? (
              <Spotlight
                className="project-invitation-spotlight"
                size={460}
                intensity={0.14}
              >
                <aside className="project-invitation">
                  <p className="eyebrow">Código aberto · Arquitetura WebGL</p>
                  <h3>{openSourceNote.name}</h3>
                  <p>{openSourceNote.summaryPt}</p>
                  <ul className="tags" aria-label="Stack deste portfólio">
                    {openSourceNote.stack.map((tech) => (
                      <li key={tech}>
                        <TechIcon name={tech} size={14} />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="project-invitation-actions">
                    <Button asChild>
                      <a
                        href={openSourceNote.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Code2 size={16} aria-hidden="true" />
                        Ver código no GitHub
                        <ArrowUpRight size={15} aria-hidden="true" />
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/curriculo">
                        <FileText size={16} aria-hidden="true" />
                        Ver Currículo / CV
                      </Link>
                    </Button>
                  </div>
                </aside>
              </Spotlight>
            ) : null}
          </div>
        </MotionConfig>
      </LazyMotion>
    </section>
  );
}
