import { articles } from "@/lib/articles";
import { profile } from "@/lib/portfolio";
import { SITE_URL, escapeXml, toCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const sortedArticles = [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  const lastBuildDate = new Date(
    sortedArticles[0]?.updatedAt ?? "2026-11-29",
  ).toUTCString();

  const itemsXml = sortedArticles
    .map((article) => {
      const link = toCanonicalUrl(`/blog/${article.slug}`);
      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>`,
        `      <category>${escapeXml(article.category)}</category>`,
        `      <description>${escapeXml(article.description)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${profile.name} — Guias de Sites 3D, SEO & Ferramentas Online`)}</title>`,
    `    <link>${escapeXml(toCanonicalUrl("/blog"))}</link>`,
    `    <atom:link href="${escapeXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml("Artigos práticos sobre criação de sites, interfaces 3D em Three.js, calculadoras online, SEO técnico, GEO e engenharia com IA.")}</description>`,
    "    <language>pt-br</language>",
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
