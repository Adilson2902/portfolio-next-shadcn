"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Box,
  Layers,
  MessageCircle,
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
import { profile, projects, type Project } from "@/lib/portfolio";

const Studio3DCanvas = dynamic(
  () => import("./Studio3DCanvas").then((m) => m.Studio3DCanvas),
  { ssr: false },
);

export interface Studio3DProps {
  lockedProjectSlug?: string;
  eyebrow?: string;
  heading?: string;
}

export function Studio3D({
  lockedProjectSlug,
  eyebrow = "Estúdio 3D Interativo",
  heading = "Explore o ecossistema em 3D real.",
}: Studio3DProps) {
  const { capabilities, is3DActive, enable3D } = useWorld3D();
  const lockedProject = lockedProjectSlug
    ? projects.find((p) => p.slug === lockedProjectSlug)
    : undefined;

  const [selectedSlug, setSelectedSlug] = useState<string>(
    lockedProject?.slug ?? projects[0].slug,
  );
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [xray, setXray] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const activeProject: Project =
    lockedProject ??
    projects.find((p) => p.slug === selectedSlug) ??
    projects[0];

  const isLocked = Boolean(lockedProject);
  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    `Olá, Adilson! Explorei o projeto ${activeProject.name} no Estúdio 3D do seu portfólio e quero conversar sobre um projeto ou experiência 3D para o meu negócio.`,
  )}`;

  function handleReset() {
    setZoom(1);
    setXray(false);
    setExploded(false);
    setAutoOrbit(true);
    setResetSignal((n) => n + 1);
  }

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
            Gire os objetos 360° com o mouse ou toque, ative o modo{" "}
            <strong>Raio-X</strong> ou <strong>Explodir 3D</strong> para
            inspecionar a arquitetura de cada produto e modelo comercial.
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
                  />
                ) : (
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
                      setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))
                    }
                  >
                    <ZoomOut size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="studio-tool-btn"
                    aria-label="Aumentar zoom 3D"
                    onClick={() =>
                      setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))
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
                {activeProject.status === "live" ? "No ar" : "Modelo / Pausado"}
              </span>
              <span className="studio-telemetry-num">{activeProject.number}</span>
            </div>

            <p className="project-niche">{activeProject.nicheLabel}</p>
            <h3>{activeProject.name}</h3>
            <p className="studio-telemetry-desc">{activeProject.description}</p>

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

            <p className="project-commercial-pitch">
              {activeProject.commercialPitch}
            </p>

            <div className="studio-telemetry-actions">
              <Link
                href={`/projetos/${activeProject.slug}`}
                className="button secondary studio-case-btn"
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
                  <span>Abrir no ar</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              ) : null}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="button primary studio-whatsapp-btn"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Orçar projeto 3D no WhatsApp</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </Spotlight>
        ) : null}
      </div>

      {!isLocked ? (
        <div
          className="studio-3d-dock"
          role="group"
          aria-label="Selecionar projeto no Estúdio 3D"
        >
          {projects.map((project) => {
            const isSelected = project.slug === activeProject.slug;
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
                  <span>{project.nicheLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

export default Studio3D;
