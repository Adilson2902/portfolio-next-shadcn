import type { CSSProperties } from "react";
import {
  getSubdomainHost,
  type Project,
  type ProjectPreviewType,
} from "@/lib/portfolio";

interface PreviewSceneConfig {
  label: string;
  pill: string;
}

const SCENE_CONFIG: Record<ProjectPreviewType, PreviewSceneConfig> = {
  hub: { label: "hub://tools", pill: "+400" },
  "design-system": { label: "tokens://3d", pill: "154+ · MCP" },
  realtime: { label: "ws://live", pill: "WebSocket" },
  ide: { label: "ide://kanban", pill: "Rust · PR" },
  game3d: { label: "arpg://3d", pill: "3D / 60fps" },
  dashboard: { label: "panel://agenda", pill: "Agenda" },
  marketplace: { label: "catalog://auto", pill: "Catálogo" },
  booking: { label: "studio://horarios", pill: "14:30" },
  event: { label: "event://rsvp", pill: "RSVP" },
};

const SLUG_PILL_OVERRIDES: Partial<Record<string, string>> = {
  "toolspace-fipe": "FIPE 3D",
  "toolspace-fitness": "42 ex. 3D",
  "toolspace-med": "MedBot IA",
  "toolspace-enem": "TRI · SISU",
  "toolspace-residencia": "Simulados",
  "toolspace-credito": "SAC · Price",
  "toolspace-energia": "88 itens · kWh",
  "toolspace-mei": "CNAE · DAS",
};

function renderPreviewBody(
  previewType: ProjectPreviewType,
  accent: string,
  pillText: string,
) {
  switch (previewType) {
    case "hub":
      return (
        <div
          className="preview-scene-hub"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-search-bar"
            style={{
              transform: "translateZ(16px)",
              borderColor: `${accent}66`,
            }}
          >
            <span
              className="preview-search-dot"
              style={{ background: accent }}
            />
            <span className="preview-line-short" />
          </div>
          <div
            className="preview-mini-grid"
            style={{ transform: "translateZ(24px)" }}
          >
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className="preview-tool-tile"
                style={{
                  borderColor: idx % 2 === 0 ? `${accent}70` : undefined,
                  background: idx === 1 ? `${accent}2b` : undefined,
                }}
              />
            ))}
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(38px)",
              borderColor: `${accent}99`,
              boxShadow: `0 10px 24px -8px ${accent}66`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "design-system":
      return (
        <div
          className="preview-scene-ds"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-token-stack"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="preview-token-cube preview-cube-back"
              style={{
                transform: "translateZ(16px) rotateZ(-6deg)",
                borderColor: `${accent}55`,
              }}
            />
            <div
              className="preview-token-cube preview-cube-mid"
              style={{
                transform: "translateZ(26px) rotateZ(4deg)",
                borderColor: `${accent}88`,
                background: `${accent}24`,
              }}
            />
            <div
              className="preview-token-cube preview-cube-front"
              style={{
                transform: "translateZ(38px)",
                borderColor: accent,
                boxShadow: `0 12px 26px -10px ${accent}80`,
              }}
            >
              <span
                className="preview-swatch-dot"
                style={{ background: accent }}
              />
              <span className="preview-swatch-dot preview-swatch-cyan" />
              <span className="preview-swatch-dot preview-swatch-pink" />
            </div>
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(42px)",
              borderColor: `${accent}99`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "ide":
      return (
        <div
          className="preview-scene-ide"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-kanban-cols"
            style={{ transform: "translateZ(20px)" }}
          >
            {[0, 1, 2].map((col) => (
              <div
                key={col}
                className="preview-kanban-col"
                style={{
                  borderColor: col === 1 ? `${accent}80` : undefined,
                  background: col === 1 ? `${accent}18` : undefined,
                }}
              >
                <span
                  className="preview-kanban-card"
                  style={{
                    background:
                      col === 0
                        ? "rgba(255, 255, 255, 0.14)"
                        : col === 1
                          ? `${accent}44`
                          : "rgba(52, 211, 153, 0.34)",
                    borderColor:
                      col === 1
                        ? `${accent}aa`
                        : col === 2
                          ? "rgba(52, 211, 153, 0.72)"
                          : undefined,
                  }}
                />
                <span className="preview-kanban-card" />
              </div>
            ))}
          </div>
          <div
            className="preview-ide-cli"
            style={{
              transform: "translateZ(28px)",
              borderColor: `${accent}66`,
            }}
          >
            <span
              className="preview-cli-prompt"
              style={{ background: "#fb923c" }}
            />
            <span className="preview-line-med" />
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(40px)",
              borderColor: `${accent}99`,
              boxShadow: `0 10px 24px -8px ${accent}77`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "game3d":
      return (
        <div
          className="preview-scene-game3d"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-arena-rig"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="preview-arena-platform"
              style={{
                transform: "translateZ(14px) rotateX(56deg) rotateZ(45deg)",
                borderColor: `${accent}99`,
                background: `linear-gradient(135deg, ${accent}38, rgba(14, 10, 30, 0.9))`,
              }}
            />
            <div
              className="preview-arena-ring"
              style={{
                transform: "translateZ(22px) rotateX(64deg)",
                borderColor: `${accent}cc`,
                boxShadow: `0 0 18px ${accent}66`,
              }}
            />
            <div
              className="preview-arena-crystal"
              style={{
                transform: "translateZ(34px) rotate(45deg)",
                borderColor: accent,
                background: `linear-gradient(135deg, #ffffffcc, ${accent})`,
                boxShadow: `0 0 22px ${accent}aa`,
              }}
            />
            <span
              className="preview-arena-shard preview-shard-left"
              style={{
                transform: "translateZ(28px)",
                background: `${accent}cc`,
              }}
            />
            <span
              className="preview-arena-shard preview-shard-right"
              style={{
                transform: "translateZ(30px)",
                background: "#38bdf8",
              }}
            />
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(42px)",
              borderColor: `${accent}99`,
              boxShadow: `0 10px 24px -8px ${accent}77`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "realtime":
      return (
        <div
          className="preview-scene-realtime"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-chat-bubble preview-chat-left"
            style={{
              transform: "translateZ(20px)",
              borderColor: `${accent}66`,
            }}
          >
            <span className="preview-line-med" />
          </div>
          <div
            className="preview-chat-bubble preview-chat-right"
            style={{
              transform: "translateZ(30px)",
              background: `${accent}30`,
              borderColor: `${accent}aa`,
            }}
          >
            <span className="preview-line-short" />
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(40px)",
              borderColor: `${accent}99`,
              boxShadow: `0 10px 24px -8px ${accent}77`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "dashboard":
      return (
        <div
          className="preview-scene-dashboard"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-chart-bars"
            style={{ transform: "translateZ(22px)" }}
          >
            {[42, 68, 54, 88, 72].map((height, idx) => (
              <span
                key={idx}
                className="preview-chart-bar"
                style={{
                  height: `${height}%`,
                  background:
                    idx === 3
                      ? accent
                      : `linear-gradient(180deg, ${accent}aa, ${accent}33)`,
                }}
              />
            ))}
          </div>
          <div
            className="preview-agenda-rows"
            style={{ transform: "translateZ(30px)" }}
          >
            <span className="preview-line-med" />
            <span className="preview-line-short" />
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(38px)",
              borderColor: `${accent}99`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "marketplace":
      return (
        <div
          className="preview-scene-marketplace"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-filter-pills"
            style={{ transform: "translateZ(16px)" }}
          >
            <span
              className="preview-pill-dot"
              style={{ background: accent }}
            />
            <span className="preview-pill-dot" />
            <span className="preview-pill-dot" />
          </div>
          <div
            className="preview-catalog-cards"
            style={{ transform: "translateZ(26px)" }}
          >
            <div
              className="preview-catalog-card"
              style={{ borderColor: `${accent}88` }}
            >
              <span
                className="preview-catalog-thumb"
                style={{ background: `${accent}33` }}
              />
              <span className="preview-line-short" />
            </div>
            <div className="preview-catalog-card">
              <span className="preview-catalog-thumb" />
              <span className="preview-line-short" />
            </div>
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(38px)",
              borderColor: `${accent}99`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "booking":
      return (
        <div
          className="preview-scene-booking"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-calendar-grid"
            style={{ transform: "translateZ(20px)" }}
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((day) => (
              <span
                key={day}
                className="preview-calendar-cell"
                style={{
                  background: day === 4 || day === 7 ? accent : undefined,
                  opacity: day === 4 || day === 7 ? 0.9 : 0.4,
                }}
              />
            ))}
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(38px)",
              borderColor: `${accent}99`,
              boxShadow: `0 10px 24px -8px ${accent}77`,
            }}
          >
            {pillText}
          </div>
        </div>
      );

    case "event":
      return (
        <div
          className="preview-scene-event"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="preview-invite-arch"
            style={{
              transform: "translateZ(22px)",
              borderColor: `${accent}88`,
              background: `linear-gradient(160deg, ${accent}22, rgba(16, 16, 28, 0.7))`,
            }}
          >
            <span
              className="preview-invite-crest"
              style={{ borderColor: accent }}
            />
            <span className="preview-line-short" />
          </div>
          <div
            className="preview-float-pill"
            style={{
              transform: "translateZ(38px)",
              borderColor: `${accent}99`,
            }}
          >
            {pillText}
          </div>
        </div>
      );
  }
}

/**
 * Isometric layered 3D preview showcase for a portfolio project card.
 */
export function ProjectPreview3D({ project }: { project: Project }) {
  const scene = SCENE_CONFIG[project.previewType];
  const label = project.previewLabel ?? scene.label;
  const pillText = SLUG_PILL_OVERRIDES[project.slug] ?? scene.pill;
  const liveHost =
    project.status === "live" ? getSubdomainHost(project.url) : null;
  const accentStyle = {
    "--preview-accent": project.accent,
  } as CSSProperties;

  return (
    <div
      className="project-preview-3d"
      data-preview-type={project.previewType}
      aria-hidden="true"
      style={accentStyle}
    >
      <div
        className="preview-3d-glow"
        style={{
          background: `radial-gradient(circle at 75% 20%, ${project.accent}3d, transparent 68%)`,
        }}
      />
      <div
        className="preview-3d-stage"
        style={{
          transformStyle: "preserve-3d",
          transform: "perspective(760px) rotateX(11deg) rotateY(-11deg)",
        }}
      >
        <div
          className="preview-3d-window"
          style={{
            transformStyle: "preserve-3d",
            transform: "translateZ(8px)",
            borderColor: `${project.accent}4d`,
          }}
        >
          <div className="preview-3d-chrome">
            <span className="preview-chrome-dots">
              <span />
              <span />
              <span />
            </span>
            {liveHost ? (
              <span className="preview-chrome-host">{liveHost}</span>
            ) : null}
            <span className="preview-chrome-label">{label}</span>
          </div>
          <div
            className="preview-3d-canvas"
            style={{ transformStyle: "preserve-3d" }}
          >
            {renderPreviewBody(project.previewType, project.accent, pillText)}
          </div>
        </div>
      </div>
    </div>
  );
}
