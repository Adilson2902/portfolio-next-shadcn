"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { ProjectPreviewType } from "@/lib/portfolio";
import { WebGLErrorBoundary } from "@/components/World3D/WebGLErrorBoundary";
import {
  ProjectSculpture3D,
  type SculptureRotationState,
} from "./ProjectSculpture3D";

export interface Studio3DCanvasProps {
  previewType: ProjectPreviewType;
  accent: string;
  xray: boolean;
  exploded: boolean;
  autoOrbit: boolean;
  zoom: number;
  resetSignal: number;
  compact: boolean;
  fallback?: ReactNode;
}

export function Studio3DCanvas({
  previewType,
  accent,
  xray,
  exploded,
  autoOrbit,
  zoom,
  resetSignal,
  compact,
  fallback = null,
}: Studio3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const targetRotRef = useRef<SculptureRotationState>({ x: 0.12, y: -0.4 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    targetRotRef.current = { x: 0.12, y: -0.4 };
  }, [resetSignal, previewType]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.01 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  const handleContextRestored = useCallback(() => {
    setContextLost(false);
  }, []);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };

    targetRotRef.current.y += dx * 0.011;
    targetRotRef.current.x = THREE.MathUtils.clamp(
      targetRotRef.current.x + dy * 0.008,
      -0.85,
      0.85,
    );
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    isDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  if (contextLost) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback} resetKey={previewType}>
      <div
        ref={containerRef}
        className="studio-3d-canvas-wrap"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        role="img"
        aria-label="Cena 3D interativa do projeto selecionado — arraste para girar 360 graus"
      >
        <Canvas
          camera={{ position: [0, 0.35, 5.2], fov: 42 }}
          dpr={compact ? [1, 1.25] : [1, 1.75]}
          frameloop={inView ? "always" : "never"}
          gl={{
            antialias: !compact,
            alpha: true,
            powerPreference: compact ? "low-power" : "high-performance",
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <ProjectSculpture3D
            previewType={previewType}
            accent={accent}
            xray={xray}
            exploded={exploded}
            autoOrbit={autoOrbit}
            zoom={zoom}
            targetRotRef={targetRotRef}
            isDraggingRef={isDraggingRef}
            onContextLost={handleContextLost}
            onContextRestored={handleContextRestored}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export default Studio3DCanvas;
