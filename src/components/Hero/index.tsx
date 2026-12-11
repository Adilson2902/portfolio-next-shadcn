import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  FileText,
  Mail,
  Sparkles,
} from "lucide-react";
import {
  AnimatedShinyText,
  LayeredCard,
  PerspectiveGrid,
} from "aura-ui-effects";
import { Button } from "aura-ui-components";
import { TechIcon } from "@/components/TechIcon";
import { profile } from "@/lib/portfolio";
import { PrintResumeButton } from "./PrintResumeButton";

const HERO_TECHS = [
  "Next.js",
  "React",
  "TypeScript",
  "Rust",
  "React Native",
  "Three.js",
];

export function Hero() {
  return (
    <section
      id="home"
      className="hero section-shell"
      aria-labelledby="hero-title"
    >
      <div className="hero-aurora-beam" aria-hidden="true" />
      <PerspectiveGrid className="hero-perspective-grid" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />{" "}
          <AnimatedShinyText>
            {profile.role} · {profile.location}
          </AnimatedShinyText>
        </p>
        <h1 id="hero-title">
          <span>{profile.name}</span>Engenharia Front-end, Full-Stack e{" "}
          <em>interfaces Web 3D em produção.</em>
        </h1>
        <p className="hero-description">{profile.bio}</p>
        <div className="hero-velocity-strip">
          <Briefcase size={14} aria-hidden="true" />
          <span>{profile.availability}</span>
        </div>
        <div className="actions">
          <Button asChild size="lg" variant="gradient">
            <Link href="/curriculo">
              <FileText aria-hidden="true" /> Ver Currículo / CV{" "}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#projects">
              Explorar Projetos <ArrowDownRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <div className="hero-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href="#contact">
            <Mail size={14} aria-hidden="true" /> Contato
          </a>
          <PrintResumeButton />
        </div>
      </div>
      <div className="portrait-panel">
        <LayeredCard className="portrait-3d-card" maxTilt={10} depth={24}>
          <div className="portrait-frame" data-depth="2">
            <Image
              src="/myphoto.jpeg"
              alt="Adilson Adriano"
              fill
              priority
              sizes="(max-width: 760px) 85vw, 400px"
              className="portrait"
            />
          </div>
          <div className="hero-portrait-meta" data-depth="4">
            <span className="portrait-meta-pill is-availability">
              <span className="portrait-badge-dot" aria-hidden="true" />
              <span>Disponível · Remoto</span>
            </span>
            <span className="portrait-meta-pill is-proof">
              <Sparkles size={13} aria-hidden="true" />
              <span>22 subdomínios · +400 ferramentas</span>
            </span>
          </div>
          <div className="portrait-tech-strip" data-depth="5">
            {HERO_TECHS.map((tech) => (
              <span key={tech} className="portrait-tech-pill" title={tech}>
                <TechIcon name={tech} size={15} />
                <span className="sr-only">{tech}</span>
              </span>
            ))}
          </div>
        </LayeredCard>
        <div className="portrait-caption">
          <span>{profile.role}</span>
          <span>{profile.stackSummary}</span>
        </div>
      </div>
    </section>
  );
}
