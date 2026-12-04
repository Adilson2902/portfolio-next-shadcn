import {
  services,
  homeCoreServices,
  featured3DService,
  getServiceBySlug,
} from "./services";
import { getArticleBySlug } from "./articles";
import { getProjectBySlug } from "./portfolio";

describe("services catalog", () => {
  it("defines 7 services with unique slugs, SEO metadata, deliverables, process steps, and FAQs", () => {
    expect(services).toHaveLength(7);
    expect(homeCoreServices).toHaveLength(6);
    expect(featured3DService.slug).toBe("sites-3d-interativos-threejs");

    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(services.length);

    services.forEach((service) => {
      expect(service.seoTitle.length).toBeGreaterThan(20);
      expect(service.metaDescription.length).toBeGreaterThan(40);
      expect(service.deliverables.length).toBeGreaterThanOrEqual(3);
      expect(service.idealFor.length).toBeGreaterThanOrEqual(3);
      expect(service.processSteps).toHaveLength(4);
      expect(service.faqs.length).toBeGreaterThanOrEqual(2);
      expect(service.whatsappText).toContain("Adilson");
      expect(service.description).not.toMatch(/200%|500\+|35%|60%/);
      expect(service.description).not.toMatch(/mais de 300|\+300/i);

      expect(getServiceBySlug(service.slug)?.name).toBe(service.name);
      service.relatedProjectSlugs.forEach((slug) => {
        expect(getProjectBySlug(slug)).toBeDefined();
      });
      service.relatedArticleSlugs.forEach((slug) => {
        expect(getArticleBySlug(slug)).toBeDefined();
      });
    });

    expect(getServiceBySlug("nao-existe")).toBeUndefined();
  });
});
