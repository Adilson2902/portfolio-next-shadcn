"use client";

import { useSyncExternalStore } from "react";

export type World3DPreset = "orbital" | "cyber" | "zen";
export type World3DPreference = "auto" | "on" | "off";

interface NetworkInformationLike {
  saveData?: boolean;
}

export interface WebGLCapabilities {
  supported: boolean;
  enabled: boolean;
  compact: boolean;
  reducedMotion: boolean;
  saveData: boolean;
}

const SERVER_CAPABILITIES: WebGLCapabilities = {
  supported: false,
  enabled: false,
  compact: false,
  reducedMotion: false,
  saveData: false,
};

let cachedCapabilities: WebGLCapabilities | null = null;

export function resetWebGLCapabilitiesCache(): void {
  cachedCapabilities = null;
}

export function getWebGLCapabilities(): WebGLCapabilities {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return SERVER_CAPABILITIES;
  }

  if (cachedCapabilities === null) {
    const probe = document.createElement("canvas");
    const supported = !!(
      probe.getContext("webgl2") || probe.getContext("webgl")
    );
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const connection = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const saveData = Boolean(connection?.saveData);
    const compact =
      window.matchMedia?.("(max-width: 768px), (pointer: coarse)").matches ??
      false;

    cachedCapabilities = {
      supported,
      enabled: supported && !reducedMotion && !saveData,
      compact,
      reducedMotion,
      saveData,
    };
  }

  return cachedCapabilities;
}

const subscribeNoop = () => () => {};
const getServerCapabilities = (): WebGLCapabilities => SERVER_CAPABILITIES;

export function useWebGLCapabilities(): WebGLCapabilities {
  return useSyncExternalStore(
    subscribeNoop,
    getWebGLCapabilities,
    getServerCapabilities,
  );
}
