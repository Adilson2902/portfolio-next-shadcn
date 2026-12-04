import { articles } from "@/lib/articles";
import { faqs, liveSites, profile, projects } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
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
        name: "Adilson Adriano — Sites, Sistemas Web, Ferramentas Online & 3D",
        inLanguage: "pt-BR",
        description:
          "Portfólio e estúdio de desenvolvimento de Adilson Adriano: sites comerciais para empresas, calculadoras e micro-SaaS, aplicativos mobile e interfaces 3D com entrega ágil assistida por IA.",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/myphoto.jpeg`,
        email: profile.email,
        jobTitle:
          "Desenvolvedor Front-end, Web 3D & Criador de Produtos Digitais",
        address: {
          "@type": "PostalAddress",
          addressCountry: "BR",
        },
        sameAs: [
          profile.linkedin,
          profile.github,
          ...liveSites
            .map((site) => site.url)
            .filter((url) => url !== SITE_URL),
        ],
        knowsAbout: [
          "Next.js",
          "React",
          "React Native",
          "Expo",
          "TypeScript",
          "Three.js",
          "WebGL",
          "Tailwind CSS",
          "Aura UI Design System",
          "Cursor",
          "Claude",
          "ChatGPT",
          "Google Gemini",
          "SEO Técnico",
          "Micro-SaaS",
          "Calculadoras Interativas",
          "Supabase",
          "Cloudflare Pages",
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
        name: "Adilson Adriano | Sites, Sistemas Web, Ferramentas SaaS & 3D",
        inLanguage: "pt-BR",
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Adilson Adriano — Criação de Sites, Sistemas Web, Ferramentas Online & 3D",
        url: `${SITE_URL}/`,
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
        name: "Guias sobre SEO, Ferramentas Online, IA e 3D",
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: article.title,
          url: toCanonicalUrl(`/blog/${article.slug}`),
        })),
      },
      buildFaqJsonLd(faqs, `${SITE_URL}/#faq`),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export const JsonLd = HomeJsonLd;
