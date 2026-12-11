"use client";

import Link from "next/link";
import { useState } from "react";
import { Box, Pause, Play, Sparkles, X } from "lucide-react";
import { useWorld3D } from "./World3DContext";
import type { World3DPreset } from "./webglCapabilities";

const PRESET_LABEL: Record<World3DPreset, string> = {
  orbital: "Orbital",
  cyber: "Cyber",
  zen: "Zen",
};

export function SpatialHUD3D() {
  const {
    capabilities,
    is3DActive,
    preset,
    activeChapter,
    toggle3D,
    cyclePreset,
  } = useWorld3D();

  // Null means follow viewport default (collapsed on mobile <=768px, open on desktop)
  // without causing an SSR/client hydration mismatch.
  const [manualOpen, setManualOpen] = useState<boolean | null>(null);
  const isExpanded = manualOpen ?? !capabilities.compact;
  const isCollapsed = !isExpanded;

  return (
    <aside
      className={`spatial-hud-3d spatial-hud no-print${isCollapsed ? " is-collapsed" : ""}`}
      aria-label="Controles do universo 3D"
    >
      <button
        type="button"
        className="spatial-hud-toggle"
        aria-expanded={isExpanded}
        aria-controls="spatial-hud-body"
        aria-label="Controles 3D"
        title={isExpanded ? "Recolher controles 3D" : "Abrir controles 3D"}
        onClick={() => setManualOpen(isCollapsed)}
      >
        {isExpanded ? (
          <X size={16} aria-hidden="true" />
        ) : (
          <Box size={16} aria-hidden="true" />
        )}
      </button>

      <div id="spatial-hud-body" className="spatial-hud-body">
        <div className="spatial-hud-chapter">
          <span
            className={`spatial-hud-dot${is3DActive ? " is-live" : ""}`}
            aria-hidden="true"
          />
          <span>3D · {activeChapter}</span>
        </div>

        {capabilities.supported ? (
          <>
            <button
              type="button"
              className="spatial-hud-btn"
              onClick={cyclePreset}
              aria-label={`Alternar atmosfera 3D (atual: ${PRESET_LABEL[preset]})`}
              title="Alternar atmosfera 3D"
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>{PRESET_LABEL[preset]}</span>
            </button>

            <button
              type="button"
              className="spatial-hud-btn"
              aria-pressed={is3DActive}
              onClick={toggle3D}
              aria-label={is3DActive ? "Pausar 3D" : "Ativar 3D"}
            >
              {is3DActive ? (
                <Pause size={13} aria-hidden="true" />
              ) : (
                <Play size={13} aria-hidden="true" />
              )}
              <span>{is3DActive ? "Pausar 3D" : "Ativar 3D"}</span>
            </button>
          </>
        ) : null}

        <Link href="/#studio-3d" className="spatial-hud-link">
          <Box size={13} aria-hidden="true" />
          <span>Estúdio 3D</span>
        </Link>
      </div>
    </aside>
  );
}
