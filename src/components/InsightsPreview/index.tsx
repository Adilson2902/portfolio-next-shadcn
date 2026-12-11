import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
} from "lucide-react";
import { Card3D } from "aura-ui-effects";
import { TechIcon } from "@/components/TechIcon";
import { articles } from "@/lib/articles";
import { formatDatePtBr } from "@/lib/seo";

const FEATURED_SLUGS = [
  "interfaces-3d-nextjs-rapidas-no-celular",
  "portfolio-e-sites-3d-threejs-nextjs-boas-praticas",
  "seo-e-geo-aparecer-google-chatgpt-perplexity",
  "desenvolvimento-acelerado-ia-cursor-claude-gpt",
];

export default function InsightsPreview() {
  const featuredArticles = FEATURED_SLUGS.map((slug) =>
    articles.find((article) => article.slug === slug),
  ).filter((article): article is NonNullable<typeof article> =>
    Boolean(article),
  );

  return (
    <section
      id="insights"
      className="section-shell section-space"
      aria-labelledby="insights-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Artigos &amp; Notas de Engenharia</p>
          <h2 id="insights-title">
            Arquitetura Web 3D,
            <br />
            performance, SEO e IA.
          </h2>
        </div>
        <div className="insights-heading-aside">
          <p>
            Guias técnicos documentando decisões reais aplicadas em produção:
            WebGL no celular, Next.js estático, SEO/GEO e qualidade com IA.
          </p>
          <Link href="/blog" className="insights-all-link">
            <span>Explorar todos os {articles.length} artigos</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="insights-grid">
        {featuredArticles.map((article) => (
          <Card3D
            key={article.slug}
            maxTilt={7}
            scale={1.015}
            className="insight-card-wrap !p-0"
          >
            <article
              className="insight-card"
              style={{ "--insight-accent": article.accent } as CSSProperties}
            >
              <div className="insight-card-meta">
                <span className="insight-category">{article.category}</span>
                <div className="blog-card-dates">
                  <span>
                    <Calendar size={12} aria-hidden="true" />
                    {formatDatePtBr(article.publishedAt)}
                  </span>
                  <span className="insight-readtime">
                    <Clock size={12} aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              <h3>
                <Link href={`/blog/${article.slug}`}>{article.title}</Link>
              </h3>

              <p className="insight-description">{article.description}</p>

              <ul
                className="tags insight-tags"
                aria-label={`Temas de ${article.title}`}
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
                <span>Ler artigo técnico</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </Card3D>
        ))}
      </div>
    </section>
  );
}
