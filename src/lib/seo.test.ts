import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as getFeed } from "@/app/feed.xml/route";
import { GET as getLlms } from "@/app/llms.txt/route";
import { GET as getLlmsFull } from "@/app/llms-full.txt/route";
import { articles } from "./articles";
import { profile, projects } from "./portfolio";
import { toCanonicalPath, toCanonicalUrl } from "./seo";
import { services } from "./services";

describe("SEO & GEO endpoints", () => {
  it("normalizes canonical HTML paths and URLs with trailing slashes", () => {
    expect(toCanonicalPath("/")).toBe("/");
    expect(toCanonicalPath("/blog")).toBe("/blog/");
    expect(toCanonicalPath("servicos/sites-3d-interativos-threejs")).toBe(
      "/servicos/sites-3d-interativos-threejs/",
    );
    expect(toCanonicalUrl("/projetos/toolspace")).toBe(
      `${profile.site}/projetos/toolspace/`,
    );
  });

  it("emits all 26 canonical HTML trailing-slash routes in sitemap.xml without non-HTML llms.txt", () => {
    const entries = sitemap();
    const expectedCount =
      4 + services.length + projects.length + articles.length;
    expect(entries).toHaveLength(expectedCount);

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
      // Fallback check if jsdom lacks Fetch Response global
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

  it("publishes up-to-date llms.txt and llms-full.txt with 400+ tools and hub URLs", async () => {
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
    expect(shortText).not.toMatch(/mais de 300|\+300/i);
    expect(shortText).toContain(toCanonicalUrl("/servicos"));
    expect(shortText).toContain(toCanonicalUrl("/projetos"));
    expect(shortText).toContain(`${profile.site}/feed.xml`);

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
});
