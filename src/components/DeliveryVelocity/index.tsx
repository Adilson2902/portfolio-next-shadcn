"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  FileText,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { BorderBeam, LayeredCard } from "aura-ui-effects";
import { TechIcon } from "@/components/TechIcon";
import { profile } from "@/lib/portfolio";

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  shortDesc: string;
  icon: LucideIcon;
  accent: string;
  tools: string[];
  technicalFocus: string;
  productionOutcome: string;
  advantage: string;
  codeSnippet: string[];
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "scope",
    step: "01",
    title: "Arquitetura & Contratos Tipados",
    shortDesc:
      "Modelagem de domínios, contratos TypeScript estritos e rotas semânticas antes da implementação.",
    icon: Sparkles,
    accent: "#38bdf8",
    tools: ["TypeScript", "Next.js", "Claude", "ChatGPT / OpenAI"],
    technicalFocus:
      "Requisitos funcionais, separação entre dados, componentes e camadas de SEO/acessibilidade.",
    productionOutcome:
      "Esquemas previsíveis, zero acoplamento desnecessário e base fácil de manter em equipe.",
    advantage:
      "Claude e ChatGPT aceleram exploração de trade-offs e casos de borda enquanto a arquitetura permanece sob critério de engenharia.",
    codeSnippet: [
      "$ arch-plan --mode strict-ts --routes static-export",
      "✓ Contratos de dados unificados em src/lib/portfolio.ts",
      "✓ Rotas canônicas, JSON-LD contextual e semântica HTML",
      "→ Base modular pronta para escalar em web, mobile e API",
    ],
  },
  {
    id: "build",
    step: "02",
    title: "Implementação, Design System & Web 3D",
    shortDesc:
      "Componentes reutilizáveis do Aura UI, React 19, Next.js 16 e cenas Three.js com orçamento mobile.",
    icon: Cpu,
    accent: "#a855f7",
    tools: ["Cursor", "React", "Next.js", "Aura UI", "Three.js"],
    technicalFocus:
      "Componentização limpa, isolamento de client boundaries e renderização WebGL segura para GPU mobile.",
    productionOutcome:
      "UI fluida com fallback gracioso, reduced-motion respeitado e tokens consistentes via Tailwind v4.",
    advantage:
      "No Cursor, cada entrega reutiliza pacotes versionados do Aura UI e padrões validados do Toolspace em vez de código descartável.",
    codeSnippet: [
      "$ build-ui --stack next16,react19,aura-ui,threejs",
      "✓ Pacotes npm aura-ui-* integrados com tree-shaking",
      "✓ WebGL progressivo (client-only, DPR adaptativo, pausa fora da tela)",
      "→ Interface 3D marcante com primeira pintura leve",
    ],
  },
  {
    id: "quality",
    step: "03",
    title: "Qualidade, Testes & Acessibilidade",
    shortDesc:
      "TypeScript strict, ESLint limpo, testes automatizados em Jest/Testing Library e auditoria de contraste.",
    icon: ShieldCheck,
    accent: "#34d399",
    tools: ["Jest", "Testing Library", "ESLint", "TypeScript"],
    technicalFocus:
      "Cobertura de fluxos críticos, semântica ARIA, navegação por teclado e integridade factual de dados.",
    productionOutcome:
      "Build determinístico com 0 erros de tipagem, 0 warnings de lint e regressões bloqueadas antes do deploy.",
    advantage:
      "Velocidade com IA só gera valor real quando acompanhada de revisão estrita, tipagem forte e suíte de testes automatizados.",
    codeSnippet: [
      "$ npm run typecheck && npm run lint && npm test",
      "✓ TypeScript strict: 0 erros",
      "✓ ESLint 9: 0 erros · 0 warnings",
      "✓ Jest + Testing Library: fluxos e contratos validados",
    ],
  },
  {
    id: "deploy",
    step: "04",
    title: "Exportação Estática & Edge CDN",
    shortDesc:
      "Build estático otimizado (out/) na Cloudflare Pages com headers de segurança, cache e observabilidade.",
    icon: Rocket,
    accent: "#f472b6",
    tools: ["Cloudflare Pages", "GitHub", "Supabase", "Expo"],
    technicalFocus:
      "Exportação estática (output: 'export'), redirecionamento 301 de domínio canônico e entrega global na edge.",
    productionOutcome:
      "Aplicações no ar em HTTPS com baixa latência, sitemap XML, RSS 2.0, llms.txt e manutenção previsível.",
    advantage:
      "Publicação automatizada na Cloudflare Pages reduz superfície operacional e entrega HTML pré-renderizado direto da borda.",
    codeSnippet: [
      "$ npm run build # Next.js output: 'export' -> out/",
      "✓ Cloudflare Pages deploy: adilson.toolspace.com.br",
      "✓ _middleware.ts (301 canonical) + _headers + sitemap.xml",
      "→ Ecossistema em produção monitorado e pronto para evoluir",
    ],
  },
];

const AI_BADGES = ["Cursor", "Claude", "ChatGPT / OpenAI", "Google Gemini"];

export default function DeliveryVelocity() {
  const [activeStageId, setActiveStageId] = useState<string>("quality");
  const activeStage =
    WORKFLOW_STAGES.find((stage) => stage.id === activeStageId) ??
    WORKFLOW_STAGES[0];

  return (
    <section
      id="velocity"
      className="section-shell section-space velocity-section"
      aria-labelledby="velocity-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Engenharia, Qualidade &amp; Arquitetura</p>
          <h2 id="velocity-title">
            Velocidade com IA.
            <br />
            Rigor de engenharia.
          </h2>
        </div>
        <p>
          Combino <strong>Cursor</strong>, <strong>Claude</strong>,{" "}
          <strong>ChatGPT</strong> e <strong>Google Gemini</strong> a{" "}
          <strong>TypeScript estrito</strong>, design system próprio (
          <strong>Aura UI</strong>) e testes automatizados em{" "}
          <strong>Jest / Testing Library</strong> — acelerando entregas sem abrir
          mão de código limpo, acessibilidade e deploy estável na Cloudflare
          Pages.
        </p>
      </div>

      <div className="velocity-bento">
        <div
          className="velocity-pipeline"
          role="group"
          aria-label="Etapas do fluxo de engenharia e qualidade"
        >
          {WORKFLOW_STAGES.map((stage) => {
            const Icon = stage.icon;
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isActive}
                data-selected={isActive ? "true" : "false"}
                className={`velocity-step-card${isActive ? " is-selected" : ""}`}
                style={{ "--stage-accent": stage.accent } as CSSProperties}
                onClick={() => setActiveStageId(stage.id)}
              >
                <div className="velocity-step-head">
                  <span className="velocity-step-num">{stage.step}</span>
                  <span className="velocity-step-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                </div>
                <div className="velocity-step-body">
                  <h3>{stage.title}</h3>
                  <p>{stage.shortDesc}</p>
                  <div className="velocity-step-tools">
                    {stage.tools.map((tool) => (
                      <span key={tool} className="velocity-mini-pill">
                        <TechIcon name={tool} size={13} />
                        <span>{tool}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <LayeredCard
          className="velocity-cockpit-3d !p-0"
          maxTilt={8}
          depth={18}
        >
          <BorderBeam duration={8} color="accent" borderWidth={1.5}>
            <div className="velocity-cockpit-inner">
              <div className="velocity-cockpit-chrome" data-depth="2">
                <div className="velocity-chrome-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="velocity-chrome-path">
                  <Terminal size={12} aria-hidden="true" />
                  engineering://pipeline-producao
                </span>
                <span className="velocity-chrome-status">
                  Etapa {activeStage.step}
                </span>
              </div>

              <div className="velocity-ai-badges" data-depth="3">
                {AI_BADGES.map((badge) => (
                  <span key={badge} className="velocity-ai-badge">
                    <TechIcon name={badge} size={14} />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className="velocity-cockpit-header" data-depth="3">
                <h3>{activeStage.title}</h3>
                <p>{activeStage.advantage}</p>
              </div>

              <div className="velocity-terminal" data-depth="4">
                {activeStage.codeSnippet.map((line) => (
                  <div key={line} className="velocity-terminal-line">
                    {line}
                  </div>
                ))}
              </div>

              <div className="velocity-io-grid" data-depth="3">
                <div className="velocity-io-box">
                  <span>Foco técnico</span>
                  <p>{activeStage.technicalFocus}</p>
                </div>
                <div className="velocity-io-box">
                  <span>Resultado em produção</span>
                  <p>{activeStage.productionOutcome}</p>
                </div>
              </div>

              <div className="velocity-cockpit-footer" data-depth="5">
                <p className="velocity-guarantee">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>
                    Código versionado, tipagem estrita, testes automatizados e
                    deploy estático na Cloudflare Pages.
                  </span>
                </p>
                <div className="actions">
                  <a
                    className="button primary velocity-cta-btn"
                    href={profile.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Code2 size={16} aria-hidden="true" />
                    <span>Inspecionar código no GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                  <Link className="button secondary" href="/curriculo">
                    <FileText size={16} aria-hidden="true" />
                    <span>Ver Currículo</span>
                  </Link>
                </div>
              </div>
            </div>
          </BorderBeam>
        </LayeredCard>
      </div>
    </section>
  );
}
