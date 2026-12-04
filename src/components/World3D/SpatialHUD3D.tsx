"use client";

import Link from "next/link";
import { Box, Pause, Play, Sparkles } from "lucide-react";
import { useWorld3D } from "./World3DContext";
import type { World3DPreset } from "./webglCapabilities";

const PRESET_LABEL: Record<World3DPreset, string> = {
  orbital: "Orbital",
  cyber: "Cyber",
  zen: "Zen",
};

export function SpatialHUD3D() {
  const { capabilities, is3DActive, preset, activeChapter, toggle3D, cyclePreset } =
    useWorld3D();

  return (
    <aside className="spatial-hud-3d" aria-label="Controles do universo 3D">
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
    </aside>
  );
}
