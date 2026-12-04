import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Calculator,
  Check,
  Globe,
  Layers,
  MessageCircle,
  PanelsTopLeft,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Card3D, Spotlight } from "aura-ui-effects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { profile } from "@/lib/portfolio";
import {
  OG_IMAGE_URL,
  SITE_URL,
  buildBreadcrumbJsonLd,
  defaultOgImage,
  toCanonicalUrl,
} from "@/lib/seo";
import { services, type ServiceIconId } from "@/lib/services";

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  globe: Globe,
  box: Box,
  calculator: Calculator,
  panels: PanelsTopLeft,
  bot: Bot,
  smartphone: Smartphone,
  layers: Layers,
};

export const metadata: Metadata = {
  title: "Serviços | Criação de Sites 3D, Ferramentas SaaS, Sistemas & Apps",
  description:
    "Conheça os serviços de desenvolvimento de Adilson Adriano: sites de alta conversão, experiências 3D com Three.js, calculadoras online, micro-SaaS, sistemas web, automações com IA e apps React Native.",
  alternates: { canonical: "/servicos/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: toCanonicalUrl("/servicos"),
    title: "Serviços | Adilson Adriano",
    description:
      "Sites profissionais, interfaces 3D em Three.js, ferramentas online, sistemas web, IA aplicada e apps mobile sob medida.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serviços | Adilson Adriano",
    description:
      "Sites profissionais, interfaces 3D em Three.js, calculadoras online, micro-SaaS, sistemas web e apps mobile.",
    images: [OG_IMAGE_URL],
  },
};

export default function ServicesHubPage() {
  const orderedServices = [
    ...services.filter((s) => s.featured),
    ...services.filter((s) => !s.featured),
  ];

  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    "Olá, Adilson! Vi sua página de serviços e quero conversar sobre qual solução faz mais sentido para o meu projeto.",
  )}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${toCanonicalUrl("/servicos")}#page`,
        url: toCanonicalUrl("/servicos"),
        name: "Serviços de Desenvolvimento Web, 3D, IA e Apps | Adilson Adriano",
        inLanguage: "pt-BR",
        description:
          "Catálogo completo de serviços de desenvolvimento web, interfaces 3D com Three.js, calculadoras online, micro-SaaS, sistemas web e aplicativos mobile.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "ItemList",
        name: "Serviços disponíveis",
        itemListElement: orderedServices.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.name,
          url: toCanonicalUrl(`/servicos/${service.slug}`),
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Serviços", path: "/servicos" },
      ]),
    ],
  };

  return (
    <div className="section-shell hub-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Serviços", path: "/servicos" },
        ]}
      />

      <header className="blog-hero">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Catálogo de Soluções
        </p>
        <h1>
          Sites, experiências 3D e sistemas{" "}
          <span>feitos para gerar clientes e escalar.</span>
        </h1>
        <p className="blog-hero-lead">
          Escolha a frente ideal para o seu momento — de sites comerciais e
          showrooms 3D em Three.js a calculadoras online, painéis administrativos,
          automações com IA e aplicativos React Native.
        </p>
      </header>

      <div className="service-grid">
        {orderedServices.map((service) => {
          const Icon = SERVICE_ICONS[service.iconId];
          const serviceWhatsapp = `${profile.whatsapp}?text=${encodeURIComponent(
            service.whatsappText,
          )}`;

          return (
            <Card3D
              key={service.slug}
              maxTilt={8}
              scale={1.015}
              className="service-card-wrap !p-0"
            >
              <Spotlight size={340} intensity={0.14} className="service-spotlight">
                <article
                  className="service-card service-card-3d"
                  style={{ "--service-accent": service.accent } as CSSProperties}
                >
                  <div className="service-card-top">
                    <span className="service-icon-badge" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <div className="service-meta">
                      <span className="service-number">{service.number}</span>
                      <span className="service-badge">{service.badge}</span>
                    </div>
                  </div>

                  <h2>
                    <Link href={`/servicos/${service.slug}`}>
                      {service.name}
                    </Link>
                  </h2>
                  <p className="service-description">{service.description}</p>

                  <ul
                    className="service-deliverables"
                    aria-label={`Entregas de ${service.name}`}
                  >
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="tags service-tags" aria-label="Destaques">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="service-card-actions">
                    <Link
                      href={`/servicos/${service.slug}`}
                      className="service-detail-link"
                    >
                      <span>Ver escopo e detalhes</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <a
                      className="service-cta"
                      href={serviceWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Solicitar orçamento no WhatsApp</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only">
                        {" "}
                        sobre {service.name} (abre em nova aba)
                      </span>
                    </a>
                  </div>
                </article>
              </Spotlight>
            </Card3D>
          );
        })}
      </div>

      <Spotlight className="article-cta-box" size={440} intensity={0.12}>
        <p className="eyebrow">Simulação rápida</p>
        <h2>Ainda em dúvida sobre qual formato escolher?</h2>
        <p>
          Monte seu escopo em 30 segundos no simulador interativo ou envie uma
          mensagem direta para definirmos o melhor caminho.
        </p>
        <div className="actions">
          <a
            className="button primary"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Conversar no WhatsApp</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Link className="button secondary" href="/#solutions">
            <span>Abrir Simulador de Projeto</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Spotlight>
    </div>
  );
}
