"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  useWebGLCapabilities,
  type WebGLCapabilities,
  type World3DPreference,
  type World3DPreset,
} from "./webglCapabilities";

const STORAGE_KEY = "portfolio-3d-mode";
const PRESET_ORDER: World3DPreset[] = ["orbital", "cyber", "zen"];

const SECTION_CHAPTER_MAP: Record<string, string> = {
  home: "INÍCIO",
  projects: "PROJETOS",
  "studio-3d": "ESTÚDIO 3D",
  stack: "STACK",
  tech: "STACK",
  about: "SOBRE",
  activity: "TRAJETÓRIA",
  velocity: "ENGENHARIA",
  "live-sites": "EM PRODUÇÃO",
  live: "EM PRODUÇÃO",
  insights: "ARTIGOS",
  contact: "CONTATO",
  services: "SERVIÇOS",
  solutions: "SIMULADOR",
  faq: "FAQ",
};

interface World3DContextValue {
  capabilities: WebGLCapabilities;
  userPreference: World3DPreference;
  is3DActive: boolean;
  preset: World3DPreset;
  activeChapter: string;
  toggle3D: () => void;
  enable3D: () => void;
  cyclePreset: () => void;
}

const World3DContext = createContext<World3DContextValue | null>(null);

const preferenceListeners = new Set<() => void>();

function readPreferenceSnapshot(): World3DPreference {
  if (typeof window === "undefined") return "auto";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "on" || raw === "off" || raw === "auto") {
      return raw;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return "auto";
}

function getServerPreferenceSnapshot(): World3DPreference {
  return "auto";
}

function subscribePreference(listener: () => void): () => void {
  preferenceListeners.add(listener);
  return () => {
    preferenceListeners.delete(listener);
  };
}

function writePreference(next: World3DPreference) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
  }
  preferenceListeners.forEach((listener) => listener());
}

export function resolveRouteChapter(pathname: string | null): string {
  if (!pathname || pathname === "/") return "INÍCIO";
  if (pathname.startsWith("/curriculo")) return "CURRÍCULO";
  if (pathname.startsWith("/servicos")) return "SERVIÇOS";
  if (pathname.startsWith("/projetos")) return "ESTUDO DE CASO";
  if (pathname.startsWith("/blog")) return "ARTIGOS";
  return "PORTFÓLIO";
}

export function World3DProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const capabilities = useWebGLCapabilities();
  const userPreference = useSyncExternalStore(
    subscribePreference,
    readPreferenceSnapshot,
    getServerPreferenceSnapshot,
  );
  const [preset, setPreset] = useState<World3DPreset>("orbital");
  const [scrollChapter, setScrollChapter] = useState<string>("INÍCIO");

  const is3DActive =
    capabilities.supported &&
    (userPreference === "on"
      ? true
      : userPreference === "off"
        ? false
        : capabilities.enabled);

  const toggle3D = useCallback(() => {
    writePreference(is3DActive ? "off" : "on");
  }, [is3DActive]);

  const enable3D = useCallback(() => {
    writePreference("on");
  }, []);

  const cyclePreset = useCallback(() => {
    setPreset((current) => {
      const idx = PRESET_ORDER.indexOf(current);
      return PRESET_ORDER[(idx + 1) % PRESET_ORDER.length];
    });
  }, []);

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]"),
    );
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio)
          ) {
            bestEntry = entry;
          }
        }
        if (bestEntry) {
          const id = bestEntry.target.getAttribute("id") ?? "";
          const mapped = SECTION_CHAPTER_MAP[id];
          if (mapped) {
            setScrollChapter(mapped);
          }
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.05, 0.25, 0.5],
      },
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [pathname]);

  const activeChapter =
    pathname === "/" ? scrollChapter : resolveRouteChapter(pathname);

  const value = useMemo<World3DContextValue>(
    () => ({
      capabilities,
      userPreference,
      is3DActive,
      preset,
      activeChapter,
      toggle3D,
      enable3D,
      cyclePreset,
    }),
    [
      capabilities,
      userPreference,
      is3DActive,
      preset,
      activeChapter,
      toggle3D,
      enable3D,
      cyclePreset,
    ],
  );

  return (
    <World3DContext.Provider value={value}>{children}</World3DContext.Provider>
  );
}

export function useWorld3D(): World3DContextValue {
  const ctx = useContext(World3DContext);
  if (!ctx) {
    return {
      capabilities: {
        supported: false,
        enabled: false,
        compact: false,
        reducedMotion: false,
        saveData: false,
      },
      userPreference: "auto",
      is3DActive: false,
      preset: "orbital",
      activeChapter: "INÍCIO",
      toggle3D: () => {},
      enable3D: () => {},
      cyclePreset: () => {},
    };
  }
  return ctx;
}
