"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Box,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Move3d,
  Orbit,
  RotateCcw,
  Scan,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { BorderBeam, Spotlight } from "aura-ui-effects";
import { TechIcon } from "@/components/TechIcon";
import { ProjectPreview3D } from "@/components/Projects/ProjectPreview3D";
import { useWorld3D } from "@/components/World3D/World3DContext";
import {
  getFeaturedProjects,
  getSubdomainHost,
  projects,
  type Project,
} from "@/lib/portfolio";

const Studio3DCanvas = dynamic(
  () => import("./Studio3DCanvas").then((m) => m.Studio3DCanvas),
  { ssr: false },
);

const FEATURED_PROJECTS = getFeaturedProjects();

type DockScope = "featured" | "all";

export interface Studio3DProps {
  lockedProjectSlug?: string;
  eyebrow?: string;
  heading?: string;
}

export function Studio3D({
  lockedProjectSlug,
  eyebrow = "Estúdio 3D Interativo · Three.js & WebGL",
  heading = "Inspecione a arquitetura em 3D real.",
}: Studio3DProps) {
  const { capabilities, is3DActive, enable3D } = useWorld3D();
  const lockedProject = lockedProjectSlug
    ? projects.find((p) => p.slug === lockedProjectSlug)
    : undefined;

  const [dockScope, setDockScope] = useState<DockScope>("featured");
  const [selectedSlug, setSelectedSlug] = useState<string>(
    lockedProject?.slug ?? FEATURED_PROJECTS[0]?.slug ?? projects[0].slug,
  );
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [xray, setXray] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const dockProjects = dockScope === "featured" ? FEATURED_PROJECTS : projects;
  const activeProject: Project =
    lockedProject ??
    projects.find((p) => p.slug === selectedSlug) ??
    projects[0];

  const isLocked = Boolean(lockedProject);
  const keyHighlights = activeProject.verifiableHighlights.slice(0, 2);
  const primaryDecision = activeProject.architectureDecisions[0];
  const activeLiveHost =
    activeProject.status === "live"
      ? getSubdomainHost(activeProject.url)
      : null;

  function handleDockScopeChange(nextScope: DockScope) {
    setDockScope(nextScope);
    if (
      nextScope === "featured" &&
      !FEATURED_PROJECTS.some((project) => project.slug === selectedSlug) &&
      FEATURED_PROJECTS[0]
    ) {
      setSelectedSlug(FEATURED_PROJECTS[0].slug);
    }
  }

  function handleReset() {
    setZoom(1);
    setXray(false);
    setExploded(false);
    setAutoOrbit(true);
    setResetSignal((n) => n + 1);
  }

  const cssFallback = (
    <div className="studio-3d-fallback">
      <ProjectPreview3D project={activeProject} />
      <div className="studio-3d-fallback-note">
        <p>
          {capabilities.supported
            ? "O modo WebGL 3D está pausado no momento — exibindo prévia 3D leve em CSS."
            : "Visualização 3D em CSS otimizada para este dispositivo."}
        </p>
        {capabilities.supported ? (
          <button
            type="button"
            className="studio-enable-btn"
            onClick={enable3D}
          >
            Ativar WebGL 3D
          </button>
        ) : null}
      </div>
    </div>
  );

  return (
    <section
      id={isLocked ? "project-studio-3d" : "studio-3d"}
      className={
        isLocked
          ? "studio-3d-embedded"
          : "section-shell section-space studio-3d-section"
      }
      aria-labelledby={isLocked ? undefined : "studio-3d-title"}
      aria-label={isLocked ? `Estúdio 3D de ${activeProject.name}` : undefined}
    >
      {!isLocked ? (
        <div className="section-heading">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="studio-3d-title">{heading}</h2>
          </div>
          <p>
            Gire cada escultura procedural 360° com o mouse ou toque e ative{" "}
            <strong>Raio-X</strong> ou <strong>Explodir 3D</strong> para
            explorar a estrutura técnica dos {projects.length} sistemas do
            ecossistema.
          </p>
        </div>
      ) : null}

      <div
        className={`studio-3d-grid${isLocked ? " is-locked" : ""}`}
        style={{ "--studio-accent": activeProject.accent } as CSSProperties}
      >
        <div className="studio-3d-viewport">
          <BorderBeam duration={9} color="accent" borderWidth={1.5}>
            <div className="studio-3d-stage-box">
              <div className="studio-3d-stage-header">
                <span className="studio-drag-badge">
                  <Move3d size={14} aria-hidden="true" />
                  <span>Arraste 360°</span>
                </span>
                <span className="studio-project-chip">
                  <Box size={13} aria-hidden="true" />
                  <span>{activeProject.name}</span>
                  {activeLiveHost ? (
                    <span className="studio-stage-host">
                      · {activeLiveHost}
                    </span>
                  ) : null}
                </span>
              </div>

              <div className="studio-3d-canvas-slot">
                {is3DActive ? (
                  <Studio3DCanvas
                    previewType={activeProject.previewType}
                    accent={activeProject.accent}
                    xray={xray}
                    exploded={exploded}
                    autoOrbit={autoOrbit}
                    zoom={zoom}
                    resetSignal={resetSignal}
                    compact={capabilities.compact}
                    fallback={cssFallback}
                  />
                ) : (
                  cssFallback
                )}
              </div>

              <div
                className="studio-3d-toolbar"
                role="toolbar"
                aria-label="Controles da cena 3D"
              >
                <button
                  type="button"
                  aria-pressed={autoOrbit}
                  className={`studio-tool-btn${autoOrbit ? " is-active" : ""}`}
                  onClick={() => setAutoOrbit((v) => !v)}
                >
                  <Orbit size={14} aria-hidden="true" />
                  <span>Auto-Órbita</span>
                </button>
                <button
                  type="button"
                  aria-pressed={xray}
                  className={`studio-tool-btn${xray ? " is-active" : ""}`}
                  onClick={() => setXray((v) => !v)}
                >
                  <Scan size={14} aria-hidden="true" />
                  <span>Raio-X</span>
                </button>
                <button
                  type="button"
                  aria-pressed={exploded}
                  className={`studio-tool-btn${exploded ? " is-active" : ""}`}
                  onClick={() => setExploded((v) => !v)}
                >
                  <Layers size={14} aria-hidden="true" />
                  <span>Explodir 3D</span>
                </button>
                <div className="studio-zoom-group">
                  <button
                    type="button"
                    className="studio-tool-btn"
                    aria-label="Diminuir zoom 3D"
                    onClick={() =>
                      setZoom((z) =>
                        Math.max(0.75, Number((z - 0.15).toFixed(2))),
                      )
                    }
                  >
                    <ZoomOut size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="studio-tool-btn"
                    aria-label="Aumentar zoom 3D"
                    onClick={() =>
                      setZoom((z) =>
                        Math.min(1.45, Number((z + 0.15).toFixed(2))),
                      )
                    }
                  >
                    <ZoomIn size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="studio-tool-btn"
                    aria-label="Resetar cena 3D"
                    onClick={handleReset}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>Resetar</span>
                  </button>
                </div>
              </div>
            </div>
          </BorderBeam>
        </div>

        {!isLocked ? (
          <Spotlight className="studio-3d-telemetry" size={420} intensity={0.14}>
            <div className="studio-telemetry-top">
              <span className={`status-badge ${activeProject.status}`}>
                {activeProject.status === "live"
                  ? "Em produção"
                  : "Estudo de arquitetura"}
              </span>
              <span className="studio-telemetry-num">
                {activeProject.number}
              </span>
            </div>

            <p className="project-niche">{activeProject.role}</p>
            <h3>{activeProject.name}</h3>
            {activeLiveHost ? (
              <div className="project-subdomain-row">
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-subdomain-badge"
                >
                  <Globe size={12} aria-hidden="true" />
                  <span>{activeLiveHost}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            ) : null}
            <p className="studio-telemetry-desc">{activeProject.description}</p>

            {primaryDecision ? (
              <p className="project-commercial-pitch">
                <Cpu
                  size={14}
                  aria-hidden="true"
                  style={{
                    display: "inline",
                    marginRight: "6px",
                    verticalAlign: "-2px",
                  }}
                />
                {primaryDecision}
              </p>
            ) : null}

            {keyHighlights.length > 0 ? (
              <ul
                className="service-deliverables"
                aria-label={`Escopo verificável de ${activeProject.name}`}
              >
                {keyHighlights.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <ul
              className="tags studio-telemetry-stack"
              aria-label={`Tecnologias de ${activeProject.name}`}
            >
              {activeProject.stack.map((tech) => (
                <li key={tech}>
                  <TechIcon name={tech} size={14} />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>

            <div className="studio-telemetry-actions">
              <Link
                href={`/projetos/${activeProject.slug}`}
                className="button primary studio-case-btn"
              >
                <span>Ver estudo de caso</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              {activeProject.status === "live" ? (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button secondary"
                >
                  <span>Demo ao vivo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              ) : null}
              {activeProject.repoUrl ? (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button secondary"
                >
                  <Code2 size={15} aria-hidden="true" />
                  <span>Código-fonte</span>
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              ) : null}
            </div>
          </Spotlight>
        ) : null}
      </div>

      {!isLocked ? (
        <div className="studio-dock-shell">
          <div className="studio-dock-header">
            <span className="studio-dock-label">
              Esculturas 3D disponíveis
            </span>
            <div
              className="studio-dock-scope-group"
              role="group"
              aria-label="Escopo da lista de projetos no Estúdio 3D"
            >
              <button
                type="button"
                aria-pressed={dockScope === "featured"}
                className={`studio-dock-scope-btn${dockScope === "featured" ? " is-active" : ""}`}
                onClick={() => handleDockScopeChange("featured")}
              >
                Destaques ({FEATURED_PROJECTS.length})
              </button>
              <button
                type="button"
                aria-pressed={dockScope === "all"}
                className={`studio-dock-scope-btn${dockScope === "all" ? " is-active" : ""}`}
                onClick={() => handleDockScopeChange("all")}
              >
                Todos os projetos ({projects.length})
              </button>
            </div>
          </div>

          <div
            className={`studio-3d-dock studio-dock${dockScope === "all" ? " is-expanded" : ""}`}
            role="group"
            aria-label="Selecionar projeto no Estúdio 3D"
          >
            {dockProjects.map((project) => {
              const isSelected = project.slug === activeProject.slug;
              const dockSubtitle =
                project.status === "live"
                  ? getSubdomainHost(project.url)
                  : "Estudo · Arquitetura";

              return (
                <button
                  key={project.slug}
                  type="button"
                  aria-pressed={isSelected}
                  className={`studio-dock-item${isSelected ? " is-selected" : ""}`}
                  style={{ "--dock-accent": project.accent } as CSSProperties}
                  onClick={() => setSelectedSlug(project.slug)}
                >
                  <span className="studio-dock-num">{project.number}</span>
                  <span className="studio-dock-meta">
                    <strong>{project.name}</strong>
                    <span>{dockSubtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default Studio3D;
