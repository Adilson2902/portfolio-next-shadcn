import { profile } from "./portfolio";

export const SITE_URL = profile.site;
export const OG_IMAGE_PATH = "/opengraph-image";
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;

export const defaultOgImage = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Adilson Adriano — Sites, Sistemas Web, Ferramentas Online & Interfaces 3D",
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Normalizes an internal HTML route path to always start and end with `/`.
 */
export function toCanonicalPath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === "/") {
    return "/";
  }
  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.endsWith("/")
    ? withLeadingSlash
    : `${withLeadingSlash}/`;
}

/**
 * Resolves a canonical absolute URL under the production domain with trailing slash.
 */
export function toCanonicalUrl(path: string): string {
  return `${SITE_URL}${toCanonicalPath(path)}`;
}

/**
 * Builds a Schema.org BreadcrumbList node with canonical trailing-slash URLs.
 */
export function buildBreadcrumbJsonLd(items: ReadonlyArray<BreadcrumbItem>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}

/**
 * Builds a Schema.org FAQPage node from question/answer pairs.
 */
export function buildFaqJsonLd(
  items: ReadonlyArray<FaqEntry>,
  id?: string,
) {
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Escapes XML special characters for safe RSS 2.0 serialization.
 */
export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
