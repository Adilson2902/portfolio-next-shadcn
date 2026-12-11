"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, BookOpen, Calendar, Clock } from "lucide-react";
import { Card3D } from "aura-ui-effects";
import { TechIcon } from "@/components/TechIcon";
import type { Article } from "@/lib/articles";
import { formatDatePtBr } from "@/lib/seo";

export function BlogCatalog({ articles }: { articles: Article[] }) {
  const categories = [
    "Todos",
    ...Array.from(new Set(articles.map((article) => article.category))),
  ];
  const [activeCategory, setActiveCategory] = useState<string>("Todos");

  const visibleArticles =
    activeCategory === "Todos"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <>
      <div
        className="project-filter-bar blog-category-bar"
        role="group"
        aria-label="Filtrar guias por categoria"
      >
        {categories.map((category) => {
          const isActive = category === activeCategory;
          const count =
            category === "Todos"
              ? articles.length
              : articles.filter((a) => a.category === category).length;

          return (
            <button
              key={category}
              type="button"
              className={`project-filter-btn${isActive ? " active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
            >
              <span>{category}</span>
              <span className="project-filter-count" aria-hidden="true">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="blog-grid">
        {visibleArticles.map((article) => (
          <Card3D
            key={article.slug}
            maxTilt={7}
            scale={1.015}
            className="insight-card-wrap !p-0"
          >
            <article
              className="insight-card blog-article-card"
              style={{ "--insight-accent": article.accent } as CSSProperties}
            >
              <div className="insight-card-meta">
                <span className="insight-category">{article.category}</span>
                <div className="blog-card-dates">
                  <span>
                    <Calendar size={12} aria-hidden="true" />
                    {formatDatePtBr(article.publishedAt)}
                  </span>
                  <span>
                    <Clock size={12} aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              <h2>
                <Link href={`/blog/${article.slug}`}>{article.title}</Link>
              </h2>

              <p className="insight-description">{article.description}</p>

              <p className="blog-takeaway-snippet">{article.takeaway}</p>

              <ul
                className="tags insight-tags"
                aria-label={`Tecnologias em ${article.title}`}
              >
                {article.stack.map((tech) => (
                  <li key={tech}>
                    <TechIcon name={tech} size={13} />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>

              <Link href={`/blog/${article.slug}`} className="insight-read-link">
                <BookOpen size={14} aria-hidden="true" />
                <span>Ler artigo completo</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </Card3D>
        ))}
      </div>
    </>
  );
}
