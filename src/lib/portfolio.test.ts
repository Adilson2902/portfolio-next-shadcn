import {
  projects,
  liveSites,
  techGroups,
  activity,
  faqs,
  profile,
  resume,
  contactIntents,
  getProjectBySlug,
  getFeaturedProjects,
  getLiveProjects,
  getLiveSitesByCategory,
  getSubdomainHost,
  type ProjectPreviewType,
} from "./portfolio";
import { getArticleBySlug } from "./articles";
import { getServiceBySlug } from "./services";

const EXPECTED_PREVIEW_TYPES: Record<string, ProjectPreviewType> = {
  Toolspace: "hub",
  "Aura UI": "design-system",
  toolspaceDev: "ide",
  "Valen Rush": "game3d",
  VidaSim: "game3d",
  Sintonia: "realtime",
  "Toolspace FIPE 3D": "marketplace",
  "Toolspace Fitness 3D": "booking",
  "toolspaceMed (Medicina IA)": "dashboard",
  "Toolspace ENEM": "hub",
  "Toolspace Residência": "dashboard",
  "Toolspace Crédito": "hub",
  "Toolspace Energia": "hub",
  "Toolspace MEI": "hub",
  "Auto Escola Manager": "dashboard",
  "Veículos Maceió": "marketplace",
  "Estetico Masso": "booking",
  "Sites para Casamento": "event",
};

const FORBIDDEN_FABRICATIONS =
  /Wiipo|ImuneKids|200%|500\+|35%|60%|150%|50000|50k LOC|999\+|2021 - Atual|2019 - 2021/i;

describe("portfolio data", () => {
  it("points the canonical site to the live custom domain and exposes verified engineer profile fields", () => {
    expect(profile.site).toBe("https://adilson.toolspace.com.br");
    expect(profile.github).toMatch(/^https:\/\/github\.com\/[A-Za-z0-9-]+$/);
    expect(profile.githubRepo).toMatch(
      /^https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/,
    );
    expect(profile.role).toMatch(/Front-end|Full-Stack/i);
    expect(profile.location).toBe("Maceió, AL — Brasil · Remoto");
    expect(profile.email).toBe("nunojraa3@gmail.com");
    expect(profile.professionalEmail).toBe("contato@toolspace.com.br");
    expect(profile.availability).toBeTruthy();
    expect(getSubdomainHost("https://dev.toolspace.com.br/")).toBe(
      "dev.toolspace.com.br",
    );
  });

  it("keeps all 18 projects unique with valid preview types, HUD labels, metadata, and verified relations", () => {
    expect(projects).toHaveLength(18);
    const names = projects.map((p) => p.name);
    const slugs = projects.map((p) => p.slug);
    const numbers = projects.map((p) => p.number);
    expect(new Set(names).size).toBe(names.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(numbers).size).toBe(numbers.length);
    expect(numbers).toEqual(
      Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, "0")),
    );

    projects.forEach((p) => {
      expect(["live", "paused"]).toContain(p.status);
      expect(["product", "business"]).toContain(p.audience);
      expect(p.previewType).toBe(EXPECTED_PREVIEW_TYPES[p.name]);
      if (p.status === "live") {
        expect(p.previewLabel).toBeTruthy();
      }
      expect(p.accent).toMatch(/^#[0-9a-f]{6}$/i);
      expect(p.role.trim().length).toBeGreaterThan(5);
      expect(p.seoTitle.length).toBeGreaterThan(20);
      expect(p.metaDescription.length).toBeGreaterThan(40);
      expect(p.keywords.length).toBeGreaterThanOrEqual(3);
      expect(p.verifiableHighlights.length).toBeGreaterThanOrEqual(3);
      expect(p.architectureDecisions.length).toBeGreaterThanOrEqual(3);
      expect(p.features.length).toBeGreaterThanOrEqual(3);
      expect(p.architectureHighlights.length).toBeGreaterThanOrEqual(3);
      expect(p.nicheLabel.trim().length).toBeGreaterThan(0);
      expect(p.commercialPitch.trim().length).toBeGreaterThan(0);
      expect(JSON.stringify(p)).not.toMatch(FORBIDDEN_FABRICATIONS);
      expect(JSON.stringify(p)).not.toMatch(/mais de 300|\+300/i);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.url).toMatch(/^https:\/\//);
      expect(getProjectBySlug(p.slug)?.name).toBe(p.name);

      p.relatedServiceSlugs.forEach((serviceSlug) => {
        expect(getServiceBySlug(serviceSlug)).toBeDefined();
      });
      p.relatedArticleSlugs.forEach((articleSlug) => {
        expect(getArticleBySlug(articleSlug)).toBeDefined();
      });
    });

    expect(getProjectBySlug("inexistente")).toBeUndefined();

    const auraUi = getProjectBySlug("aura-ui");
    expect(auraUi?.repoUrl).toBe("https://github.com/Adilson2902/aura-ui-mcp");
    const auraSerialized = JSON.stringify(auraUi);
    expect(auraSerialized).toContain("154 componentes web");
    expect(auraSerialized).toContain("44 efeitos 3D");
    expect(auraSerialized).toContain("4 cenas WebGL");
    expect(auraSerialized).toContain("69 componentes React Native");
    expect(auraSerialized).toContain("33 temas");
    expect(auraSerialized).toContain("Registry shadcn");
    expect(auraSerialized).toContain("React 19");
    expect(auraSerialized).toContain("Tailwind CSS v4");
    expect(auraSerialized).toContain("React Native");
    expect(auraSerialized).toContain("npx aura-ui-mcp");
  });

  it("separates the 6 flagship live products, 14 total live subdomain projects, and 4 paused studies", () => {
    const featured = getFeaturedProjects().map((p) => p.name);
    const live = getLiveProjects().map((p) => p.name);
    const paused = projects
      .filter((p) => p.status === "paused")
      .map((p) => p.name);

    expect(featured).toEqual([
      "Toolspace",
      "Aura UI",
      "toolspaceDev",
      "Valen Rush",
      "VidaSim",
      "Sintonia",
    ]);
    expect(live).toHaveLength(14);
    expect(live.slice(0, 6)).toEqual(featured);
    expect(live.slice(6)).toEqual([
      "Toolspace FIPE 3D",
      "Toolspace Fitness 3D",
      "toolspaceMed (Medicina IA)",
      "Toolspace ENEM",
      "Toolspace Residência",
      "Toolspace Crédito",
      "Toolspace Energia",
      "Toolspace MEI",
    ]);
    expect(paused).toEqual([
      "Auto Escola Manager",
      "Veículos Maceió",
      "Estetico Masso",
      "Sites para Casamento",
    ]);
    expect(
      projects.filter((p) => p.audience === "product").map((p) => p.name),
    ).toEqual(live);
    expect(
      projects.filter((p) => p.audience === "business").map((p) => p.name),
    ).toEqual(paused);
  });

  it("provides a recruiter-first structured resume contract with all 6 flagships, Rust, MCP, and zero fabrications", () => {
    expect(resume.headline).toMatch(/Front-end|Full-Stack/i);
    expect(resume.headlineEn).toMatch(/Front-end|Full-Stack/i);
    expect(resume.summaryPt.length).toBeGreaterThan(80);
    expect(resume.summaryEn.length).toBeGreaterThan(80);
    expect(resume.coreDifferentialsPt.length).toBeGreaterThanOrEqual(4);
    expect(resume.coreDifferentialsEn.length).toBeGreaterThanOrEqual(4);
    expect(resume.skillCategories.length).toBeGreaterThanOrEqual(4);
    expect(resume.trajectoryHighlights.length).toBeGreaterThanOrEqual(2);
    expect(resume.portfolioProjectNote.repoUrl).toBe(profile.githubRepo);
    expect(resume.featuredProjectSlugs).toEqual([
      "toolspace",
      "aura-ui",
      "toolspace-dev",
      "valen-rush",
      "vidasim",
      "sintonia",
    ]);

    resume.featuredProjectSlugs.forEach((slug) => {
      expect(getProjectBySlug(slug)).toBeDefined();
    });

    const allResumeSkills = resume.skillCategories.flatMap((c) => c.items);
    expect(allResumeSkills).toContain("Rust");
    expect(allResumeSkills).toContain("MCP (Model Context Protocol)");

    // Optional unverified sections stay empty until explicitly confirmed by the user.
    expect(resume.experience).toEqual([]);
    expect(resume.education).toEqual([]);
    expect(resume.languages).toEqual([]);

    const serialized = JSON.stringify(resume);
    expect(serialized).toContain("MCP (Model Context Protocol)");
    expect(serialized).toContain("toolspaceDev");
    expect(serialized).toContain("Valen Rush");
    expect(serialized).toContain("VidaSim");
    expect(serialized).toContain("22 subdomínios");
    expect(serialized).toContain("aura-ui-mcp");
    expect(serialized).not.toMatch(FORBIDDEN_FABRICATIONS);
    expect(serialized).not.toMatch(/mais de 300|\+300/i);
  });

  it("prioritizes recruiting/hiring as the primary contact intent", () => {
    expect(contactIntents.length).toBeGreaterThanOrEqual(4);
    expect(contactIntents[0].id).toBe("hiring");
    expect(contactIntents[0].label).toMatch(/Vaga|Recrutamento/i);
    contactIntents.forEach((intent) => {
      expect(intent.emailSubject.length).toBeGreaterThan(10);
      expect(intent.whatsappText.length).toBeGreaterThan(20);
    });
  });

  it("lists all 22 unique verified *.toolspace.com.br live subdomains across 3 categories", () => {
    expect(liveSites).toHaveLength(22);
    const urls = liveSites.map((s) => s.url);
    expect(new Set(urls).size).toBe(22);

    expect(getLiveSitesByCategory("product")).toHaveLength(7);
    expect(getLiveSitesByCategory("vertical")).toHaveLength(8);
    expect(getLiveSitesByCategory("hub")).toHaveLength(7);

    expect(urls).toEqual(
      expect.arrayContaining([
        "https://www.toolspace.com.br",
        "https://aura.toolspace.com.br",
        "https://dev.toolspace.com.br",
        "https://valenrush.toolspace.com.br",
        "https://vidasim.toolspace.com.br",
        "https://sintonia.toolspace.com.br",
        "https://adilson.toolspace.com.br",
        "https://fipe.toolspace.com.br",
        "https://fitness.toolspace.com.br",
        "https://medicina.toolspace.com.br",
        "https://enem.toolspace.com.br",
        "https://residencia.toolspace.com.br",
        "https://credito.toolspace.com.br",
        "https://energia.toolspace.com.br",
        "https://mei.toolspace.com.br",
        "https://clt.toolspace.com.br",
        "https://financas.toolspace.com.br",
        "https://impostos.toolspace.com.br",
        "https://boleto.toolspace.com.br",
        "https://imoveis.toolspace.com.br",
        "https://carros.toolspace.com.br",
        "https://jogos.toolspace.com.br",
      ]),
    );

    liveSites.forEach((s) => {
      expect(s.url).toMatch(/^https:\/\/[a-z0-9-]+\.toolspace\.com\.br$/);
      expect(["product", "vertical", "hub"]).toContain(s.category);
      expect(s.description.length).toBeGreaterThan(0);
      expect(s.description).not.toMatch(/mais de 300|\+300/i);
      expect(s.description).not.toMatch(FORBIDDEN_FABRICATIONS);
    });
  });

  it("keeps every technology group non-empty with globally unique items including Rust and MCP", () => {
    const allItems: string[] = [];
    techGroups.forEach((g) => {
      expect(g.title.length).toBeGreaterThan(0);
      expect(g.items.length).toBeGreaterThan(0);
      allItems.push(...g.items);
    });
    expect(new Set(allItems).size).toBe(allItems.length);
    expect(allItems).toContain("Rust");
    expect(allItems).toContain("MCP (Model Context Protocol)");
  });

  it("keeps activity entries dated, titled and described without stale 300 count", () => {
    expect(activity.length).toBeGreaterThan(0);
    activity.forEach((a) => {
      expect(a.period).toBeTruthy();
      expect(a.title).toBeTruthy();
      expect(a.description).toBeTruthy();
      expect(a.description).not.toMatch(/mais de 300|\+300/i);
      expect(a.description).not.toMatch(FORBIDDEN_FABRICATIONS);
    });
  });

  it("exposes verified FAQ entries without fabricated commercial percentages or stale 300 count", () => {
    expect(faqs.length).toBeGreaterThanOrEqual(7);
    faqs.forEach((item) => {
      expect(item.question.trim().length).toBeGreaterThan(0);
      expect(item.answer.trim().length).toBeGreaterThan(0);
      expect(item.answer).not.toMatch(FORBIDDEN_FABRICATIONS);
      expect(item.answer).not.toMatch(/mais de 300|\+300/i);
    });
  });
});
