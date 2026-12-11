"use client";

import { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "motion/react";
import { Card3D } from "aura-ui-effects";
import {
  getLiveSitesByCategory,
  getSubdomainHost,
  liveSites,
  type LiveSiteCategory,
} from "@/lib/portfolio";

type LiveSiteFilter = "all" | LiveSiteCategory;

interface LiveSiteFilterOption {
  id: LiveSiteFilter;
  label: string;
  count: number;
}

const CATEGORY_CHIP_LABELS: Record<LiveSiteCategory, string> = {
  product: "Produto & App",
  vertical: "Vertical & 3D",
  hub: "Hub & Atalho",
};

const FILTER_OPTIONS: LiveSiteFilterOption[] = [
  { id: "all", label: "Todos", count: liveSites.length },
  {
    id: "product",
    label: "Produtos & Apps",
    count: getLiveSitesByCategory("product").length,
  },
  {
    id: "vertical",
    label: "Verticais & 3D",
    count: getLiveSitesByCategory("vertical").length,
  },
  {
    id: "hub",
    label: "Hubs & Atalhos",
    count: getLiveSitesByCategory("hub").length,
  },
];

export default function LiveSites() {
  const [filter, setFilter] = useState<LiveSiteFilter>("all");
  const visibleSites =
    filter === "all" ? liveSites : getLiveSitesByCategory(filter);

  return (
    <section
      id="live-sites"
      className="section-shell section-space"
      aria-labelledby="live-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            Em produção agora · {liveSites.length} subdomínios verificados
          </p>
          <h2 id="live-title">
            Ecossistema Completo —
            <br />
            {liveSites.length} Subdomínios no Ar.
          </h2>
        </div>
        <p>
          Produtos principais, verticais 3D/IA e hubs temáticos em operação
          contínua sob <code>*.toolspace.com.br</code> — cada um com deploy
          independente, HTTPS verificado e acesso direto.
        </p>
      </div>

      <div
        className="project-filter-bar live-filter-bar"
        role="group"
        aria-label="Filtrar subdomínios em produção"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className={`project-filter-btn${isActive ? " active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setFilter(option.id)}
            >
              <span>{option.label}</span>
              <span className="project-filter-count">({option.count})</span>
            </button>
          );
        })}
      </div>

      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <div className="live-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleSites.map((site) => {
                const host = getSubdomainHost(site.url);
                return (
                  <m.div
                    key={site.url}
                    layout
                    className="live-motion-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card3D
                      maxTilt={10}
                      scale={1.02}
                      className="live-card-wrap"
                    >
                      <a
                        className="live-card"
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="live-browser-bar" aria-hidden="true">
                          <span className="live-browser-dots">
                            <span className="live-browser-dot" />
                            <span className="live-browser-dot" />
                            <span className="live-browser-dot" />
                          </span>
                          <span className="live-https-badge">
                            <Lock size={10} aria-hidden="true" />
                            HTTPS
                          </span>
                          <span className="live-pulse-badge">
                            <span className="live-dot live-dot-pulse" />
                            Online
                          </span>
                        </span>
                        <div className="live-card-meta">
                          <span
                            className={`live-category-chip is-${site.category}`}
                          >
                            {CATEGORY_CHIP_LABELS[site.category]}
                          </span>
                        </div>
                        <h3>
                          <span className="live-dot" aria-hidden="true" />
                          {site.name}
                        </h3>
                        <span className="live-domain">{host}</span>
                        <p>{site.description}</p>
                        <span className="live-cta">
                          Abrir <ArrowUpRight size={14} aria-hidden="true" />
                          <span className="sr-only">
                            {" "}
                            {site.name} (abre em nova aba)
                          </span>
                        </span>
                      </a>
                    </Card3D>
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>
        </MotionConfig>
      </LazyMotion>
    </section>
  );
}
