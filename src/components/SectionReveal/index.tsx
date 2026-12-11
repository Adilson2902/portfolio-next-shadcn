"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface SectionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeImmediateReveal(listener: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }
  mq.addListener?.(listener);
  return () => mq.removeListener?.(listener);
}

function getImmediateRevealSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const reduced =
    window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
  return reduced || typeof IntersectionObserver === "undefined";
}

function getServerImmediateRevealSnapshot(): boolean {
  return false;
}

/**
 * Lightweight GPU-only section reveal optimized for React 19 hydration & mobile:
 * - Zero SSR/client hydration mismatch (consistent initial snapshot via useSyncExternalStore)
 * - Zero `filter: blur()` repaints across tall sections
 * - Triggers early (`rootMargin: "160px 0px"`, `threshold: 0.01`) so tall stacks never stall
 * - Respects `prefers-reduced-motion: reduce` reactively
 */
export function SectionReveal({
  children,
  delay = 0,
  className = "",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const immediateReveal = useSyncExternalStore(
    subscribeImmediateReveal,
    getImmediateRevealSnapshot,
    getServerImmediateRevealSnapshot,
  );
  const [intersected, setIntersected] = useState(false);

  const visible = immediateReveal || intersected;

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIntersected(true);
          io.disconnect();
        }
      },
      { rootMargin: "160px 0px", threshold: 0.01 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal-section${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={
        delay > 0 && !visible
          ? { transitionDelay: `${Math.min(delay, 120)}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
