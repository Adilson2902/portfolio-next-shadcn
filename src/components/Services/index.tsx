import Link from "next/link";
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
import { BorderBeam, Card3D, Spotlight } from "aura-ui-effects";
import { profile } from "@/lib/portfolio";
import {
  featured3DService,
  homeCoreServices,
  type ServiceIconId,
} from "@/lib/services";

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  globe: Globe,
  box: Box,
  calculator: Calculator,
  panels: PanelsTopLeft,
  bot: Bot,
  smartphone: Smartphone,
  layers: Layers,
};

export default function Services() {
  const featuredWhatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(
    featured3DService.whatsappText,
  )}`;

  return (
    <section
      id="services"
      className="section-shell section-space"
      aria-labelledby="services-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Soluções sob medida</p>
          <h2 id="services-title">
            Do site que gera clientes
            <br />
            à sua própria ferramenta online.
          </h2>
        </div>
        <div className="insights-heading-aside">
          <p>
            Cada entrega parte de um objetivo concreto: atrair contatos
            qualificados, organizar a operação ou lançar um produto digital
            pronto para uso.
          </p>
          <Link href="/servicos" className="insights-all-link">
            <span>Explorar todos os serviços</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <BorderBeam duration={9} color="accent" borderWidth={1.5}>
        <Spotlight
          size={460}
          intensity={0.14}
          className="service-featured-banner"
        >
          <div className="service-featured-copy">
            <div className="service-featured-badges">
              <span className="service-icon-badge" aria-hidden="true">
                <Box size={20} />
              </span>
              <span className="service-badge">{featured3DService.badge}</span>
            </div>
            <h3>{featured3DService.name}</h3>
            <p>{featured3DService.description}</p>
            <ul className="tags" aria-label="Destaques Web 3D">
              {featured3DService.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <div className="service-featured-actions">
            <Link
              href={`/servicos/${featured3DService.slug}`}
              className="button secondary"
            >
              <span>Ver detalhes do serviço 3D</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href="#studio-3d" className="button secondary">
              <Box size={15} aria-hidden="true" />
              <span>Testar no Estúdio 3D</span>
            </a>
            <a
              href={featuredWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button primary"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Orçar experiência 3D</span>
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Spotlight>
      </BorderBeam>

      <div className="service-grid">
        {homeCoreServices.map((s) => {
          const Icon = SERVICE_ICONS[s.iconId];
          const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(s.whatsappText)}`;

          return (
            <Card3D
              key={s.slug}
              maxTilt={9}
              scale={1.015}
              className="service-card-wrap !p-0"
            >
              <Spotlight size={340} intensity={0.14} className="service-spotlight">
                <article className="service-card service-card-3d">
                  <div className="service-card-top">
                    <span className="service-icon-badge" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <div className="service-meta">
                      <span className="service-number">{s.number}</span>
                      <span className="service-badge">{s.badge}</span>
                    </div>
                  </div>

                  <h3>
                    <Link href={`/servicos/${s.slug}`}>{s.name}</Link>
                  </h3>
                  <p className="service-description">{s.description}</p>

                  <ul
                    className="service-deliverables"
                    aria-label={`Entregas de ${s.name}`}
                  >
                    {s.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="tags service-tags" aria-label="Destaques">
                    {s.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="service-card-actions">
                    <Link
                      href={`/servicos/${s.slug}`}
                      className="service-detail-link"
                    >
                      <span>Ver detalhes e escopo</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <a
                      className="service-cta"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>Solicitar orçamento no WhatsApp</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only">
                        {" "}
                        sobre {s.name} (abre em nova aba)
                      </span>
                    </a>
                  </div>
                </article>
              </Spotlight>
            </Card3D>
          );
        })}
      </div>
    </section>
  );
}
