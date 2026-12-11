import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Code2, FileText } from "lucide-react";
import { Card3D, Spotlight } from "aura-ui-effects";
import { profile, resume } from "@/lib/portfolio";

const ENGINEERING_PILLARS = [
  {
    title: "22 Subdomínios & +400 Ferramentas",
    description:
      "Arquitetura modular em Next.js, React 19 e TypeScript validada em 22 subdomínios ativos (*.toolspace.com.br), +400 ferramentas online, SEO programático e testes automatizados.",
  },
  {
    title: "Aura UI (MCP) & Experiências 3D",
    description:
      "Autor do Aura UI (154 componentes web, 44 efeitos 3D CSS, 4 cenas WebGL, 69 comp. React Native, 33 temas, CLI e MCP) e cenas WebGL/Three.js em Valen Rush, FIPE 3D e Fitness 3D.",
  },
  {
    title: "Rust, Full-Stack & Tempo Real",
    description:
      "IDE em Rust com Kanban e agentes de código em CLI (toolspaceDev), apps React Native/Expo e backends com Node.js, NestJS, Express, Socket.io, Supabase e PostgreSQL.",
  },
];

export function Skills() {
  return (
    <section
      id="about"
      className="section-shell section-space about-section"
      aria-labelledby="about-title"
    >
      <div>
        <p className="eyebrow">Sobre, Engenharia &amp; Currículo</p>
        <h2 id="about-title">
          Engenharia web, mobile e 3D
          <br />
          com foco em produto real.
        </h2>
      </div>
      <div>
        <p className="about-intro">{profile.headline}</p>
        <p>{resume.summaryPt}</p>

        <div className="about-pillars">
          {ENGINEERING_PILLARS.map((pillar) => (
            <Card3D key={pillar.title} maxTilt={8} scale={1.015}>
              <article className="about-pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            </Card3D>
          ))}
        </div>

        <Spotlight className="article-cta-box" size={420} intensity={0.12}>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Currículo pronto para recrutadores · {resume.locationLabel}
          </p>
          <h3>Resumo estruturado em formato ATS e PDF A4.</h3>
          <p>{resume.availabilityLabel}.</p>
          <ul
            className="service-deliverables"
            aria-label="Diferenciais verificáveis de engenharia"
          >
            {resume.coreDifferentialsPt.slice(0, 3).map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="actions">
            <Link className="button primary" href="/curriculo">
              <FileText size={16} aria-hidden="true" />
              <span>Abrir Currículo / CV</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              className="button secondary"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a
              className="button secondary"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Spotlight>
      </div>
    </section>
  );
}
