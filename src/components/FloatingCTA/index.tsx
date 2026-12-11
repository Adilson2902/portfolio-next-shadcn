"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileText } from "lucide-react";

const SCROLL_REVEAL_THRESHOLD = 420;

export function FloatingCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const isResumeRoute = Boolean(pathname?.startsWith("/curriculo"));

  useEffect(() => {
    if (isResumeRoute || typeof window === "undefined") {
      return;
    }

    const updateVisibility = () => {
      setVisible(window.scrollY > SCROLL_REVEAL_THRESHOLD);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, [isResumeRoute]);

  if (isResumeRoute || !visible) {
    return null;
  }

  return (
    <Link
      className="fixed floating-cta no-print"
      href="/curriculo"
      aria-label="Abrir Currículo / CV"
    >
      <FileText size={16} aria-hidden="true" />
      <span>Currículo / CV</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </Link>
  );
}
