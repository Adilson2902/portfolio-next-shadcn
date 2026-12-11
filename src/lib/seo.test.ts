import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as getFeed } from "@/app/feed.xml/route";
import { GET as getLlms } from "@/app/llms.txt/route";
import { GET as getLlmsFull } from "@/app/llms-full.txt/route";
import { GlobalJsonLd } from "@/components/JsonLd";
import { articles } from "./articles";
import { liveSites, profile, projects } from "./portfolio";
import {
  SITE_DESCRIPTION_DEFAULT,
  SITE_TITLE_DEFAULT,
  formatDatePtBr,
  toCanonicalPath,
  toCanonicalUrl,
} from "./seo";
import { services } from "./services";

describe("SEO & GEO endpoints", () => {
  it("normalizes canonical HTML paths and URLs with trailing slashes", () => {
    expect(toCanonicalPath("/")).toBe("/");
    expect(toCanonicalPath("/curriculo")).toBe("/curriculo/");
    expect(toCanonicalPath("/blog")).toBe("/blog/");
    expect(toCanonicalPath("servicos/sites-3d-interativos-threejs")).toBe(
      "/servicos/sites-3d-interativos-threejs/",
    );
    expect(toCanonicalUrl("/projetos/toolspace")).toBe(
      `${profile.site}/projetos/toolspace/`,
    );
  });

  it("formats ISO dates deterministically in UTC pt-BR without off-by-one timezone drift", () => {
    expect(formatDatePtBr("2026-11-12")).toBe("12/11/2026");
    expect(formatDatePtBr("2026-11-29")).toBe("29/11/2026");
    expect(formatDatePtBr("2026-01-01T00:00:00Z")).toBe("01/01/2026");
    expect(formatDatePtBr("invalid-date")).toBe("invalid-date");
  });

  it("exposes engineer-first default metadata copy", () => {
    expect(SITE_TITLE_DEFAULT).toMatch(/Front-end|Full-Stack/i);
    expect(SITE_DESCRIPTION_DEFAULT).toMatch(/currículo|Toolspace|Aura UI/i);
  });

  it("emits all 38 canonical HTML trailing-slash routes in sitemap.xml including /curriculo/ and all 18 projects without llms.txt", () => {
    const entries = sitemap();
    const expectedCount =
      5 + services.length + projects.length + articles.length;
    expect(entries).toHaveLength(expectedCount);
    expect(expectedCount).toBe(38);

    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain(toCanonicalUrl("/curriculo"));

    entries.forEach((entry) => {
      expect(entry.url.startsWith(profile.site)).toBe(true);
      expect(entry.url.endsWith("/")).toBe(true);
      expect(entry.url).not.toContain("llms.txt");
    });
  });

  it("exposes AI and search engine bot directives in robots.txt", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    const agents = rules.map((r) => r.userAgent);
    expect(agents).toEqual(
      expect.arrayContaining([
        "Googlebot",
        "Bingbot",
        "OAI-SearchBot",
        "GPTBot",
        "ClaudeBot",
        "PerplexityBot",
        "*",
      ]),
    );
    expect(config.sitemap).toBe(`${profile.site}/sitemap.xml`);
  });

  it("generates a valid RSS 2.0 feed containing every blog article", async () => {
    if (typeof Response === "undefined") {
      expect(typeof getFeed).toBe("function");
      return;
    }
    const response = getFeed();
    expect(response.headers.get("Content-Type")).toContain(
      "application/rss+xml",
    );
    const xml = await response.text();
    expect(xml).toContain('<rss version="2.0"');
    articles.forEach((article) => {
      expect(xml).toContain(toCanonicalUrl(`/blog/${article.slug}`));
    });
  });

  it("publishes up-to-date llms.txt and llms-full.txt with /curriculo/, 400+ tools, and engineer summary", async () => {
    if (typeof Response === "undefined") {
      expect(typeof getLlms).toBe("function");
      expect(typeof getLlmsFull).toBe("function");
      return;
    }
    const shortRes = getLlms();
    const fullRes = getLlmsFull();
    const shortText = await shortRes.text();
    const fullText = await fullRes.text();

    expect(shortText).toContain("400");
    expect(shortText).toContain("22 subdomínios");
    expect(shortText).toContain("Rust");
    expect(shortText).toContain("Maceió, AL");
    expect(shortText).toContain(profile.professionalEmail);
    expect(shortText).toContain("https://github.com/Adilson2902/aura-ui-mcp");
    expect(shortText).toContain("https://dev.toolspace.com.br");
    expect(shortText).toContain("https://valenrush.toolspace.com.br");
    expect(shortText).toContain("https://vidasim.toolspace.com.br");
    expect(shortText).toContain("https://fipe.toolspace.com.br");
    expect(shortText).toContain("https://jogos.toolspace.com.br");
    expect(shortText).toContain("MCP (Model Context Protocol)");
    expect(shortText).not.toMatch(/mais de 300|\+300/i);
    expect(shortText).not.toMatch(/Wiipo|ImuneKids|200%|500\+/i);
    expect(shortText).toContain(toCanonicalUrl("/curriculo"));
    expect(shortText).toContain(toCanonicalUrl("/servicos"));
    expect(shortText).toContain(toCanonicalUrl("/projetos"));
    expect(shortText).toContain(`${profile.site}/feed.xml`);

    expect(fullText).toContain(toCanonicalUrl("/curriculo"));
    expect(fullText).toContain("Maceió, AL");
    expect(fullText).toContain("Rust");
    expect(fullText).toContain(profile.professionalEmail);
    expect(fullText).toContain("https://github.com/Adilson2902/aura-ui-mcp");
    expect(fullText).toContain("https://dev.toolspace.com.br");
    expect(fullText).toContain("https://valenrush.toolspace.com.br");
    expect(fullText).not.toMatch(/Wiipo|ImuneKids|200%|500\+/i);

    liveSites.forEach((site) => {
      expect(shortText).toContain(site.url);
      expect(fullText).toContain(site.url);
    });

    services.forEach((service) => {
      expect(fullText).toContain(toCanonicalUrl(`/servicos/${service.slug}`));
    });
    projects.forEach((project) => {
      expect(fullText).toContain(toCanonicalUrl(`/projetos/${project.slug}`));
    });
    articles.forEach((article) => {
      expect(fullText).toContain(toCanonicalUrl(`/blog/${article.slug}`));
    });
  });

  it("emits verified Maceió PostalAddress, professional contactPoint, MCP, and aura-ui-mcp in GlobalJsonLd", () => {
    const element = GlobalJsonLd();
    const raw = (
      element.props as { dangerouslySetInnerHTML: { __html: string } }
    ).dangerouslySetInnerHTML.__html;
    const json = JSON.parse(raw) as {
      "@graph": Array<Record<string, unknown>>;
    };
    const person = json["@graph"].find((item) => item["@type"] === "Person");
    expect(person).toBeDefined();
    expect(person?.address).toEqual({
      "@type": "PostalAddress",
      addressLocality: "Maceió",
      addressRegion: "AL",
      addressCountry: "BR",
    });
    expect(person?.sameAs).toEqual(
      expect.arrayContaining([
        "https://github.com/Adilson2902/aura-ui-mcp",
        "https://dev.toolspace.com.br",
        "https://valenrush.toolspace.com.br",
        "https://vidasim.toolspace.com.br",
        "https://fipe.toolspace.com.br",
        "https://jogos.toolspace.com.br",
      ]),
    );
    expect(person?.knowsAbout).toContain("Rust");
    expect(person?.knowsAbout).toContain("MCP (Model Context Protocol)");
    expect(person?.contactPoint).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ email: profile.professionalEmail }),
      ]),
    );
  });
});
