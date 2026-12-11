import { Marquee } from "aura-ui-effects";
import { TechIcon } from "@/components/TechIcon";

interface ProofPill {
  iconName: string;
  label: string;
  accent: string;
}

const PROOF_PILLS: ProofPill[] = [
  {
    iconName: "Next.js",
    label: "22 subdomínios em produção (*.toolspace.com.br)",
    accent: "#f8fafc",
  },
  {
    iconName: "Supabase",
    label: "+400 ferramentas online (Toolspace)",
    accent: "#3ecf8e",
  },
  {
    iconName: "Aura UI",
    label: "Aura UI · 154 comp. web, 69 RN, 33 temas & MCP",
    accent: "#a855f7",
  },
  {
    iconName: "Rust",
    label: "toolspaceDev · IDE em Rust + Kanban + Agentes IA",
    accent: "#fb923c",
  },
  {
    iconName: "Three.js",
    label: "Valen Rush, FIPE 3D & Fitness 3D (WebGL)",
    accent: "#22d3ee",
  },
  {
    iconName: "React Native",
    label: "React 19 · Next.js · TypeScript · React Native",
    accent: "#38bdf8",
  },
  {
    iconName: "Socket.io",
    label: "Sintonia · Vídeo & Chat em Tempo Real (Socket.io)",
    accent: "#ec4899",
  },
  {
    iconName: "Cloudflare Pages",
    label: "Cloudflare Pages Edge · Testes Automatizados",
    accent: "#f38020",
  },
];

export function ProofRibbon() {
  return (
    <div
      className="proof-ribbon"
      aria-label="Destaques verificáveis de engenharia"
    >
      <div className="proof-ribbon-inner">
        <Marquee
          duration={34}
          pauseOnHover
          fadeEdges
          gap="1.25rem"
          className="proof-marquee"
        >
          {PROOF_PILLS.map((pill) => (
            <span
              key={pill.label}
              className="proof-pill"
              style={{ borderColor: `${pill.accent}38` }}
            >
              <TechIcon name={pill.iconName} size={15} />
              <span>{pill.label}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
