"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useWorld3D } from "./World3DContext";

const WorldScene3D = dynamic(
  () => import("./WorldScene3D").then((m) => m.WorldScene3D),
  { ssr: false },
);

export function World3DCanvas() {
  const { capabilities, is3DActive, preset } = useWorld3D();
  const [idleReady, setIdleReady] = useState(false);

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

  if (!is3DActive) return null;

  return (
    <div className="world-3d-canvas" aria-hidden="true">
      {shouldMount ? (
        <WorldScene3D compact={capabilities.compact} preset={preset} />
      ) : null}
    </div>
  );
}
