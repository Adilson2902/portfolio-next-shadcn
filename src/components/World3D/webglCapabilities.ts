"use client";

import { useSyncExternalStore } from "react";

export type World3DPreset = "orbital" | "cyber" | "zen";
export type World3DPreference = "auto" | "on" | "off";

interface NetworkInformationLike {
  saveData?: boolean;
}

interface WebGLLoseContextExt {
  loseContext?: () => void;
}

interface WebGLContextLike {
  getExtension?: (name: string) => WebGLLoseContextExt | null;
}

export interface WebGLCapabilities {
  supported: boolean;
  enabled: boolean;
  compact: boolean;
  reducedMotion: boolean;
  saveData: boolean;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const COMPACT_QUERY = "(max-width: 768px), (pointer: coarse)";

const SERVER_CAPABILITIES: WebGLCapabilities = {
  supported: false,
  enabled: false,
  compact: false,
  reducedMotion: false,
  saveData: false,
};

let cachedWebGLSupported: boolean | null = null;
let cachedCapabilities: WebGLCapabilities | null = null;

export function resetWebGLCapabilitiesCache(): void {
  cachedWebGLSupported = null;
  cachedCapabilities = null;
}

function probeWebGLSupport(): boolean {
  if (cachedWebGLSupported !== null) {
    return cachedWebGLSupported;
  }

  const probe = document.createElement("canvas");
  const gl = (probe.getContext("webgl2") ||
    probe.getContext("webgl")) as WebGLContextLike | null;
  const supported = Boolean(gl);

  // Release the probe context immediately so we do not occupy a browser WebGL slot.
  if (gl && typeof gl.getExtension === "function") {
    try {
      gl.getExtension("WEBGL_lose_context")?.loseContext?.();
    } catch {
      // Ignore environments where WEBGL_lose_context is unavailable.
    }
  }

  cachedWebGLSupported = supported;
  return supported;
}

export function getWebGLCapabilities(): WebGLCapabilities {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return SERVER_CAPABILITIES;
  }

  const supported = probeWebGLSupport();
  const reducedMotion =
    window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
  const connection = (
    navigator as Navigator & { connection?: NetworkInformationLike }
  ).connection;
  const saveData = Boolean(connection?.saveData);
  const compact = window.matchMedia?.(COMPACT_QUERY).matches ?? false;
  const enabled = supported && !reducedMotion && !saveData;

  if (
    cachedCapabilities !== null &&
    cachedCapabilities.supported === supported &&
    cachedCapabilities.enabled === enabled &&
    cachedCapabilities.compact === compact &&
    cachedCapabilities.reducedMotion === reducedMotion &&
    cachedCapabilities.saveData === saveData
  ) {
    return cachedCapabilities;
  }

  cachedCapabilities = {
    supported,
    enabled,
    compact,
    reducedMotion,
    saveData,
  };

  return cachedCapabilities;
}

function subscribeMediaQuery(
  query: string,
  listener: () => void,
): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(query);
  if (!mq) return () => {};
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }
  mq.addListener?.(listener);
  return () => mq.removeListener?.(listener);
}

function subscribeCapabilities(listener: () => void): () => void {
  const unsubReduced = subscribeMediaQuery(REDUCED_MOTION_QUERY, listener);
  const unsubCompact = subscribeMediaQuery(COMPACT_QUERY, listener);
  return () => {
    unsubReduced();
    unsubCompact();
  };
}

const getServerCapabilities = (): WebGLCapabilities => SERVER_CAPABILITIES;

export function useWebGLCapabilities(): WebGLCapabilities {
  return useSyncExternalStore(
    subscribeCapabilities,
    getWebGLCapabilities,
    getServerCapabilities,
  );
}
