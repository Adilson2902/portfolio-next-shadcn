import { articles } from "@/lib/articles";
import { faqs, liveSites, profile, projects, resume } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_DESCRIPTION_DEFAULT,
  SITE_TITLE_DEFAULT,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  toCanonicalUrl,
} from "@/lib/seo";
import { services } from "@/lib/services";

export function GlobalJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE_DEFAULT,
        inLanguage: "pt-BR",
        description: SITE_DESCRIPTION_DEFAULT,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        url: `${SITE_URL}/`,
        mainEntityOfPage: toCanonicalUrl("/curriculo"),
        image: `${SITE_URL}/myphoto.jpeg`,
        email: profile.email,
        contactPoint: [
          {
            "@type": "ContactPoint",
            email: profile.professionalEmail,
            contactType: "business",
          },
        ],
        jobTitle: profile.role,
        description: profile.headline,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Maceió",
          addressRegion: "AL",
          addressCountry: "BR",
        },
        sameAs: [
          profile.linkedin,
          profile.github,
          "https://github.com/Adilson2902/aura-ui-mcp",
          ...liveSites
            .map((site) => site.url)
            .filter((url) => url !== SITE_URL),
        ],
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Rust",
          "React Native",
          "Expo",
          "Node.js",
          "NestJS",
          "Express",
          "Socket.io",
          "Supabase",
          "PostgreSQL",
          "Three.js",
          "WebGL",
          "Canvas 2D",
          "Tailwind CSS",
          "Design Systems",
          "Aura UI Design System",
          "MCP (Model Context Protocol)",
          "Jest",
          "Testing Library",
          "Cloudflare Pages",
          "SEO Técnico",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function HomeJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE_DEFAULT,
        description: SITE_DESCRIPTION_DEFAULT,
        inLanguage: "pt-BR",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        relatedLink: [
          toCanonicalUrl("/curriculo"),
          toCanonicalUrl("/projetos"),
          toCanonicalUrl("/blog"),
          toCanonicalUrl("/servicos"),
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#products`,
        name: "Projetos e estudos de caso em destaque",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: toCanonicalUrl(`/projetos/${project.slug}`),
          description: project.description,
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#guides`,
        name: "Guias técnicos sobre Web 3D, SEO, Arquitetura e IA",
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: toCanonicalUrl(`/blog/${article.slug}`),
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function ServicesFaqJsonLd() {
  const servicesUrl = toCanonicalUrl("/servicos");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${servicesUrl}#service`,
        name: `${profile.name} — Desenvolvimento Web, Mobile, SaaS & 3D`,
        url: servicesUrl,
        image: OG_IMAGE_URL,
        email: profile.email,
        telephone: profile.phone,
        priceRange: "$$",
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        availableLanguage: ["pt-BR"],
        provider: { "@id": `${SITE_URL}/#person` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluções digitais sob medida",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            url: toCanonicalUrl(`/servicos/${service.slug}`),
            itemOffered: {
              "@type": "Service",
              name: service.name,
              url: toCanonicalUrl(`/servicos/${service.slug}`),
              description: service.description,
            },
          })),
        },
      },
      buildFaqJsonLd(faqs, `${servicesUrl}#faq`),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function ResumeJsonLd() {
  const resumeUrl = toCanonicalUrl("/curriculo");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${resumeUrl}#page`,
        url: resumeUrl,
        name: `Currículo / CV — ${profile.name}`,
        description: resume.summaryPt,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Currículo", path: "/curriculo" },
      ]),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
