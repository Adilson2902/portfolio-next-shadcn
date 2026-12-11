"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { useWorld3D } from "./World3DContext";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

const WorldScene3D = dynamic(
  () => import("./WorldScene3D").then((m) => m.WorldScene3D),
  { ssr: false },
);

export function World3DCanvas() {
  const { capabilities, is3DActive, preset } = useWorld3D();
  const [idleReady, setIdleReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const shouldMount = is3DActive && (!capabilities.compact || idleReady);

  useEffect(() => {
    if (!is3DActive || !capabilities.compact || idleReady) return;

    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(() => setIdleReady(true), {
        timeout: 450,
      });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timerId = window.setTimeout(() => setIdleReady(true), 220);
    return () => window.clearTimeout(timerId);
  }, [is3DActive, capabilities.compact, idleReady]);

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  const handleContextRestored = useCallback(() => {
    setContextLost(false);
  }, []);

  if (!is3DActive || contextLost) return null;

  return (
    <div
      className="world-3d-canvas world3d-layer no-print"
      aria-hidden="true"
    >
      {shouldMount ? (
        <WebGLErrorBoundary fallback={null} resetKey={preset}>
          <WorldScene3D
            compact={capabilities.compact}
            preset={preset}
            onContextLost={handleContextLost}
            onContextRestored={handleContextRestored}
          />
        </WebGLErrorBoundary>
      ) : null}
    </div>
  );
}
