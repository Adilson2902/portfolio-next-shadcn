"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Globe,
  Languages,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import { Spotlight } from "aura-ui-effects";
import { TechIcon } from "@/components/TechIcon";
import {
  getLiveProjects,
  getLiveSitesByCategory,
  getProjectBySlug,
  getSubdomainHost,
  liveSites,
  profile,
  resume,
  type LiveSiteCategory,
  type Project,
} from "@/lib/portfolio";

export type ResumeLanguage = "pt" | "en";

const COPY = {
  pt: {
    eyebrow: "Currículo Web & PDF (ATS)",
    location: resume.locationLabel,
    availability: resume.availabilityLabel,
    toolbarAria: "Ações do currículo",
    langGroupAria: "Idioma do currículo",
    printBtn: "Imprimir / Salvar PDF (A4)",
    downloadAtsBtn: "Baixar ATS (.txt)",
    atsDownloaded: "ATS (.txt) baixado!",
    copyEmailBtn: "Copiar e-mail",
    emailCopied: "E-mail copiado!",
    copyAtsBtn: "Copiar resumo ATS",
    atsCopied: "Resumo ATS copiado!",
    contactAria: "Informações de contato e links profissionais",
    summaryHeading: "Resumo Profissional",
    differentialsHeading: "Diferenciais Técnicos",
    skillsHeading: "Stack Técnica",
    projectsHeading: "Projetos em Produção em Destaque (6)",
    verticalsHeading: "Verticais Especializadas em Produção (8)",
    architectureLabel: "Arquitetura:",
    liveBadge: "Em produção",
    openSourceBadge: "Código aberto",
    portfolioProjectTitle: resume.portfolioProjectNote.name,
    caseStudyLink: "Estudo de caso",
    liveLinkPrefix: "Produção:",
    codeLinkPrefix: "Código:",
    trajectoryHeading: "Trajetória em Produção (2025–2026)",
    experienceHeading: "Experiência Profissional",
    educationHeading: "Formação Acadêmica",
    languagesHeading: "Idiomas",
    ecosystemHeading: `Ecossistema Completo no Ar (${liveSites.length} Subdomínios HTTPS)`,
    ecosystemGroups: {
      product: "Produtos & Apps",
      vertical: "Verticais & 3D",
      hub: "Hubs & Atalhos",
    } satisfies Record<LiveSiteCategory, string>,
    ctaEyebrow: "Próximo passo",
    ctaTitle: "Quer aprofundar na arquitetura ou conversar sobre uma vaga?",
    ctaDesc:
      "Explore os 18 estudos de caso técnicos detalhados, inspecione o código público deste portfólio no GitHub ou envie uma mensagem direta.",
    ctaProjects: "Ver estudos de caso",
    ctaCode: "Código deste portfólio",
    ctaContact: "Entrar em contato",
    newTabSr: " (abre em nova aba)",
  },
  en: {
    eyebrow: "Web & PDF Resume (ATS-Ready)",
    location: "Maceió, AL — Brazil · Remote",
    availability:
      "Open to Front-end / Full-Stack engineering roles (Remote) and technical projects",
    toolbarAria: "Resume actions",
    langGroupAria: "Resume language",
    printBtn: "Print / Save PDF (A4)",
    downloadAtsBtn: "Download ATS (.txt)",
    atsDownloaded: "ATS (.txt) downloaded!",
    copyEmailBtn: "Copy email",
    emailCopied: "Email copied!",
    copyAtsBtn: "Copy ATS summary",
    atsCopied: "ATS summary copied!",
    contactAria: "Contact details and professional profiles",
    summaryHeading: "Professional Summary",
    differentialsHeading: "Core Engineering Differentials",
    skillsHeading: "Technical Stack",
    projectsHeading: "Featured Production Projects (6)",
    verticalsHeading: "Specialized Live Verticals (8)",
    architectureLabel: "Architecture:",
    liveBadge: "Live in production",
    openSourceBadge: "Open source",
    portfolioProjectTitle: "3D Portfolio & WebGL Studio (Open Source)",
    caseStudyLink: "Case study",
    liveLinkPrefix: "Live:",
    codeLinkPrefix: "Code:",
    trajectoryHeading: "Production Trajectory (2025–2026)",
    experienceHeading: "Professional Experience",
    educationHeading: "Education",
    languagesHeading: "Languages",
    ecosystemHeading: `Complete Live Ecosystem (${liveSites.length} HTTPS Subdomains)`,
    ecosystemGroups: {
      product: "Flagship Products & Apps",
      vertical: "Specialized Verticals & 3D",
      hub: "Thematic Hubs & Shortcuts",
    } satisfies Record<LiveSiteCategory, string>,
    ctaEyebrow: "Next step",
    ctaTitle: "Evaluating my profile for a role or engineering team?",
    ctaDesc:
      "Explore all 18 detailed engineering case studies, inspect this portfolio's open-source repository on GitHub, or start a direct conversation.",
    ctaProjects: "Explore case studies",
    ctaCode: "Portfolio source code",
    ctaContact: "Get in touch",
    newTabSr: " (opens in a new tab)",
  },
} as const;

const LIVE_SITE_GROUP_ORDER: ReadonlyArray<LiveSiteCategory> = [
  "product",
  "vertical",
  "hub",
];

function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function getFeaturedResumeProjects(): Project[] {
  return resume.featuredProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => Boolean(project));
}

function getLiveVerticalProjects(): Project[] {
  return getLiveProjects().filter(
    (project) => !resume.featuredProjectSlugs.includes(project.slug),
  );
}

export function buildAtsPlainText(lang: ResumeLanguage): string {
  const copy = COPY[lang];
  const featuredProjects = getFeaturedResumeProjects();
  const liveVerticals = getLiveVerticalProjects();
  const headline = lang === "pt" ? resume.headline : resume.headlineEn;
  const summary = lang === "pt" ? resume.summaryPt : resume.summaryEn;
  const differentials =
    lang === "pt" ? resume.coreDifferentialsPt : resume.coreDifferentialsEn;

  const lines: string[] = [
    profile.name.toUpperCase(),
    headline,
    `${copy.location} | ${profile.email} | ${profile.professionalEmail} | ${profile.phone}`,
    `Portfolio: ${profile.site} | LinkedIn: ${profile.linkedin} | GitHub: ${profile.github}`,
    "",
    copy.summaryHeading.toUpperCase(),
    summary,
    "",
    copy.differentialsHeading.toUpperCase(),
    ...differentials.map((item) => `- ${item}`),
    "",
    copy.skillsHeading.toUpperCase(),
    ...resume.skillCategories.map(
      (cat) =>
        `${lang === "pt" ? cat.label : cat.labelEn}: ${cat.items.join(", ")}`,
    ),
    "",
    copy.projectsHeading.toUpperCase(),
  ];

  for (const project of featuredProjects) {
    lines.push(`${project.name} — ${project.role}`);
    for (const highlight of project.verifiableHighlights) {
      lines.push(`- ${highlight}`);
    }
    lines.push(`Stack: ${project.stack.join(", ")}`);
    lines.push(
      project.repoUrl
        ? `URL: ${project.url} | Repo: ${project.repoUrl}`
        : `URL: ${project.url}`,
    );
    lines.push("");
  }

  lines.push(copy.portfolioProjectTitle);
  lines.push(
    lang === "pt"
      ? resume.portfolioProjectNote.summaryPt
      : resume.portfolioProjectNote.summaryEn,
  );
  lines.push(`Stack: ${resume.portfolioProjectNote.stack.join(", ")}`);
  lines.push(
    `URL: ${resume.portfolioProjectNote.url} | Repo: ${resume.portfolioProjectNote.repoUrl}`,
  );
  lines.push("");

  lines.push(copy.verticalsHeading.toUpperCase());
  for (const vertical of liveVerticals) {
    lines.push(
      `- ${vertical.name} (${vertical.url}): ${vertical.description} [${vertical.stack.join(", ")}]`,
    );
  }
  lines.push("");

  lines.push(copy.trajectoryHeading.toUpperCase());
  for (const item of resume.trajectoryHighlights) {
    lines.push(
      `${item.period} — ${lang === "pt" ? item.title : item.titleEn}`,
    );
    lines.push(lang === "pt" ? item.summary : item.summaryEn);
    lines.push(`Stack: ${item.stack.join(", ")}`);
    lines.push("");
  }

  if (resume.experience.length > 0) {
    lines.push(copy.experienceHeading.toUpperCase());
    for (const exp of resume.experience) {
      const header = [exp.role, exp.company, exp.period, exp.location]
        .filter(Boolean)
        .join(" | ");
      lines.push(header);
      for (const bullet of exp.highlights) {
        lines.push(`- ${bullet}`);
      }
      if (exp.stack && exp.stack.length > 0) {
        lines.push(`Stack: ${exp.stack.join(", ")}`);
      }
      lines.push("");
    }
  }

  if (resume.education.length > 0) {
    lines.push(copy.educationHeading.toUpperCase());
    for (const edu of resume.education) {
      lines.push(`${edu.degree} — ${edu.institution} (${edu.period})`);
    }
    lines.push("");
  }

  if (resume.languages.length > 0) {
    lines.push(copy.languagesHeading.toUpperCase());
    lines.push(
      resume.languages
        .map((item) => `${item.language}: ${item.level}`)
        .join(" | "),
    );
    lines.push("");
  }

  lines.push(copy.ecosystemHeading.toUpperCase());
  for (const category of LIVE_SITE_GROUP_ORDER) {
    const groupSites = getLiveSitesByCategory(category);
    lines.push(`${copy.ecosystemGroups[category]} (${groupSites.length}):`);
    for (const site of groupSites) {
      lines.push(`- ${site.name}: ${site.url}`);
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}

export function getAtsFilename(lang: ResumeLanguage): string {
  return lang === "pt"
    ? "Adilson-Adriano-Curriculo-ATS-PT.txt"
    : "Adilson-Adriano-Resume-ATS-EN.txt";
}

function triggerAtsTextDownload(lang: ResumeLanguage): boolean {
  if (
    typeof document === "undefined" ||
    typeof URL === "undefined" ||
    typeof URL.createObjectURL !== "function"
  ) {
    return false;
  }

  const blob = new Blob([buildAtsPlainText(lang)], {
    type: "text/plain;charset=utf-8",
  });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = getAtsFilename(lang);
  anchor.style.display = "none";
  document.body.appendChild(anchor);

  try {
    anchor.click();
    return true;
  } finally {
    document.body.removeChild(anchor);
    if (typeof URL.revokeObjectURL === "function") {
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
    }
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return ok;
}

export function ResumePageView() {
  const [lang, setLang] = useState<ResumeLanguage>("pt");
  const [feedbackKey, setFeedbackKey] = useState<
    "email" | "ats" | "txt" | null
  >(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = COPY[lang];
  const featuredProjects = getFeaturedResumeProjects();
  const liveVerticals = getLiveVerticalProjects();
  const headline = lang === "pt" ? resume.headline : resume.headlineEn;
  const summary = lang === "pt" ? resume.summaryPt : resume.summaryEn;
  const differentials =
    lang === "pt" ? resume.coreDifferentialsPt : resume.coreDifferentialsEn;

  function markFeedback(key: "email" | "ats" | "txt") {
    setFeedbackKey(key);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setFeedbackKey(null);
      timerRef.current = null;
    }, 2400);
  }

  async function handleCopyEmail() {
    const ok = await copyTextToClipboard(profile.email);
    if (ok) {
      markFeedback("email");
    }
  }

  async function handleCopyAts() {
    const ok = await copyTextToClipboard(buildAtsPlainText(lang));
    if (ok) {
      markFeedback("ats");
    }
  }

  function handleDownloadAts() {
    const ok = triggerAtsTextDownload(lang);
    if (ok) {
      markFeedback("txt");
    }
  }

  function handleSelectLang(nextLang: ResumeLanguage) {
    setLang(nextLang);
    setFeedbackKey(null);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function handlePrint() {
    window.print();
  }

  const liveAnnouncement =
    feedbackKey === "email"
      ? copy.emailCopied
      : feedbackKey === "ats"
        ? copy.atsCopied
        : feedbackKey === "txt"
          ? copy.atsDownloaded
          : "";

  return (
    <div className="cv-page">
      <div
        className="cv-toolbar no-print"
        role="region"
        aria-label={copy.toolbarAria}
      >
        <div
          className="cv-lang-switch"
          role="group"
          aria-label={copy.langGroupAria}
        >
          <Languages size={15} aria-hidden="true" className="cv-lang-icon" />
          <button
            type="button"
            className={`cv-lang-btn${lang === "pt" ? " is-active" : ""}`}
            aria-pressed={lang === "pt"}
            onClick={() => handleSelectLang("pt")}
          >
            PT-BR
          </button>
          <button
            type="button"
            className={`cv-lang-btn${lang === "en" ? " is-active" : ""}`}
            aria-pressed={lang === "en"}
            onClick={() => handleSelectLang("en")}
          >
            EN
          </button>
        </div>

        <div className="cv-toolbar-actions">
          <button
            type="button"
            className="button primary cv-action-btn"
            onClick={handlePrint}
          >
            <Printer size={16} aria-hidden="true" />
            <span>{copy.printBtn}</span>
          </button>

          <button
            type="button"
            className={`button secondary cv-action-btn${feedbackKey === "txt" ? " is-copied" : ""}`}
            onClick={handleDownloadAts}
          >
            {feedbackKey === "txt" ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Download size={16} aria-hidden="true" />
            )}
            <span>
              {feedbackKey === "txt" ? copy.atsDownloaded : copy.downloadAtsBtn}
            </span>
          </button>

          <button
            type="button"
            className={`button secondary cv-action-btn${feedbackKey === "email" ? " is-copied" : ""}`}
            onClick={handleCopyEmail}
          >
            {feedbackKey === "email" ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Mail size={16} aria-hidden="true" />
            )}
            <span>
              {feedbackKey === "email" ? copy.emailCopied : copy.copyEmailBtn}
            </span>
          </button>

          <button
            type="button"
            className={`button secondary cv-action-btn${feedbackKey === "ats" ? " is-copied" : ""}`}
            onClick={handleCopyAts}
          >
            {feedbackKey === "ats" ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            <span>
              {feedbackKey === "ats" ? copy.atsCopied : copy.copyAtsBtn}
            </span>
          </button>
        </div>

        <span className="sr-only" aria-live="polite">
          {liveAnnouncement}
        </span>
      </div>

      <article className="cv-sheet" lang={lang === "pt" ? "pt-BR" : "en"}>
        <header className="cv-header">
          <div className="cv-header-top no-print">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <span className="cv-availability-pill">{copy.availability}</span>
          </div>

          <h1>{profile.name}</h1>
          <p className="cv-headline">{headline}</p>

          <ul className="cv-contact-list" aria-label={copy.contactAria}>
            <li>
              <MapPin size={14} aria-hidden="true" />
              <span>{copy.location}</span>
            </li>
            <li>
              <Mail size={14} aria-hidden="true" />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${profile.professionalEmail}`}>
                {profile.professionalEmail}
              </a>
            </li>
            <li>
              <Phone size={14} aria-hidden="true" />
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.phone}
                <span className="sr-only">{copy.newTabSr}</span>
              </a>
            </li>
            <li>
              <Globe size={14} aria-hidden="true" />
              <a href={profile.site} target="_blank" rel="noopener noreferrer">
                {stripProtocol(profile.site)}
                <span className="sr-only">{copy.newTabSr}</span>
              </a>
            </li>
            <li>
              <ArrowUpRight size={14} aria-hidden="true" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {stripProtocol(profile.linkedin)}
                <span className="sr-only">{copy.newTabSr}</span>
              </a>
            </li>
            <li>
              <Code2 size={14} aria-hidden="true" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {stripProtocol(profile.github)}
                <span className="sr-only">{copy.newTabSr}</span>
              </a>
            </li>
          </ul>
        </header>

        <section className="cv-section" aria-labelledby="cv-summary-heading">
          <h2 id="cv-summary-heading">{copy.summaryHeading}</h2>
          <p className="cv-summary-text">{summary}</p>
          <h3 className="cv-subheading">{copy.differentialsHeading}</h3>
          <ul className="cv-bullet-list">
            {differentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="cv-section" aria-labelledby="cv-skills-heading">
          <h2 id="cv-skills-heading">{copy.skillsHeading}</h2>
          <div className="cv-skills-grid">
            {resume.skillCategories.map((category) => (
              <div className="cv-skill-card" key={category.label}>
                <h3>{lang === "pt" ? category.label : category.labelEn}</h3>
                <ul className="cv-skill-tags">
                  {category.items.map((tech) => (
                    <li key={tech}>
                      <TechIcon
                        name={tech}
                        size={13}
                        className="cv-skill-icon"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section" aria-labelledby="cv-projects-heading">
          <h2 id="cv-projects-heading">{copy.projectsHeading}</h2>
          <div className="cv-projects-list">
            {featuredProjects.map((project) => (
              <article className="cv-project-card" key={project.slug}>
                <div className="cv-project-head">
                  <div>
                    <h3>{project.name}</h3>
                    <p className="cv-project-role">{project.role}</p>
                  </div>
                  <span className="status-badge live">{copy.liveBadge}</span>
                </div>

                <p className="cv-project-desc">{project.description}</p>

                <ul className="cv-bullet-list">
                  {project.verifiableHighlights.slice(0, 2).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                  {project.verifiableHighlights.slice(2).map((highlight) => (
                    <li key={highlight} className="cv-print-hide-extra">
                      {highlight}
                    </li>
                  ))}
                  {project.architectureDecisions[0] ? (
                    <li className="cv-print-hide-extra">
                      <strong>{copy.architectureLabel}</strong>{" "}
                      {project.architectureDecisions[0]}
                    </li>
                  ) : null}
                </ul>

                <div className="cv-project-meta">
                  <ul
                    className="cv-inline-stack"
                    aria-label={`Stack — ${project.name}`}
                  >
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="cv-project-links">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="cv-link-prefix">
                        {copy.liveLinkPrefix}
                      </span>{" "}
                      {getSubdomainHost(project.url)}
                      <ArrowUpRight size={13} aria-hidden="true" />
                      <span className="sr-only">{copy.newTabSr}</span>
                    </a>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="cv-link-prefix">
                          {copy.codeLinkPrefix}
                        </span>{" "}
                        {stripProtocol(project.repoUrl)}
                        <Code2 size={13} aria-hidden="true" />
                        <span className="sr-only">{copy.newTabSr}</span>
                      </a>
                    ) : null}

                    <Link
                      href={`/projetos/${project.slug}`}
                      className="cv-case-link no-print"
                    >
                      <span>{copy.caseStudyLink}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            <article className="cv-project-card cv-project-card-oss">
              <div className="cv-project-head">
                <div>
                  <h3>{copy.portfolioProjectTitle}</h3>
                  <p className="cv-project-role">
                    {lang === "pt"
                      ? "Arquitetura Front-end, WebGL 3D & SEO Técnico"
                      : "Front-end Architecture, WebGL 3D & Technical SEO"}
                  </p>
                </div>
                <span className="cv-oss-badge">{copy.openSourceBadge}</span>
              </div>

              <p className="cv-project-desc">
                {lang === "pt"
                  ? resume.portfolioProjectNote.summaryPt
                  : resume.portfolioProjectNote.summaryEn}
              </p>

              <div className="cv-project-meta">
                <ul
                  className="cv-inline-stack"
                  aria-label={`Stack — ${copy.portfolioProjectTitle}`}
                >
                  {resume.portfolioProjectNote.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="cv-project-links">
                  <a
                    href={resume.portfolioProjectNote.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="cv-link-prefix">
                      {copy.liveLinkPrefix}
                    </span>{" "}
                    {getSubdomainHost(resume.portfolioProjectNote.url)}
                    <ArrowUpRight size={13} aria-hidden="true" />
                    <span className="sr-only">{copy.newTabSr}</span>
                  </a>
                  <a
                    href={resume.portfolioProjectNote.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="cv-link-prefix">
                      {copy.codeLinkPrefix}
                    </span>{" "}
                    {stripProtocol(resume.portfolioProjectNote.repoUrl)}
                    <Code2 size={13} aria-hidden="true" />
                    <span className="sr-only">{copy.newTabSr}</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          className="cv-section"
          aria-labelledby="cv-verticals-heading"
        >
          <h2 id="cv-verticals-heading">{copy.verticalsHeading}</h2>
          <div className="cv-verticals-grid">
            {liveVerticals.map((vertical) => (
              <article className="cv-vertical-card" key={vertical.slug}>
                <div className="cv-vertical-head">
                  <h3>{vertical.name}</h3>
                  <a
                    href={vertical.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-vertical-host"
                  >
                    {getSubdomainHost(vertical.url)}
                    <ArrowUpRight size={12} aria-hidden="true" />
                    <span className="sr-only">{copy.newTabSr}</span>
                  </a>
                </div>
                <p className="cv-vertical-desc">{vertical.description}</p>
                <div className="cv-vertical-footer">
                  <span className="cv-vertical-stack">
                    {vertical.stack.join(" · ")}
                  </span>
                  <Link
                    href={`/projetos/${vertical.slug}`}
                    className="cv-case-link no-print"
                  >
                    <span>{copy.caseStudyLink}</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="cv-section"
          aria-labelledby="cv-trajectory-heading"
        >
          <h2 id="cv-trajectory-heading">{copy.trajectoryHeading}</h2>
          <div className="cv-trajectory-list">
            {resume.trajectoryHighlights.map((item) => (
              <article className="cv-trajectory-card" key={item.title}>
                <div className="cv-trajectory-head">
                  <span className="cv-period">{item.period}</span>
                  <h3>{lang === "pt" ? item.title : item.titleEn}</h3>
                </div>
                <p>{lang === "pt" ? item.summary : item.summaryEn}</p>
                <ul className="cv-inline-stack">
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {resume.experience.length > 0 ? (
          <section
            className="cv-section"
            aria-labelledby="cv-experience-heading"
          >
            <h2 id="cv-experience-heading">{copy.experienceHeading}</h2>
            <div className="cv-trajectory-list">
              {resume.experience.map((exp) => (
                <article
                  className="cv-trajectory-card"
                  key={`${exp.company}-${exp.role}-${exp.period}`}
                >
                  <div className="cv-trajectory-head">
                    <span className="cv-period">{exp.period}</span>
                    <h3>
                      {exp.role} · {exp.company}
                      {exp.location ? ` (${exp.location})` : ""}
                    </h3>
                  </div>
                  <ul className="cv-bullet-list">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {exp.stack && exp.stack.length > 0 ? (
                    <ul className="cv-inline-stack">
                      {exp.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {resume.education.length > 0 ? (
          <section
            className="cv-section"
            aria-labelledby="cv-education-heading"
          >
            <h2 id="cv-education-heading">{copy.educationHeading}</h2>
            <ul className="cv-bullet-list">
              {resume.education.map((edu) => (
                <li key={`${edu.institution}-${edu.degree}`}>
                  <strong>{edu.degree}</strong> — {edu.institution} (
                  {edu.period})
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {resume.languages.length > 0 ? (
          <section
            className="cv-section"
            aria-labelledby="cv-languages-heading"
          >
            <h2 id="cv-languages-heading">{copy.languagesHeading}</h2>
            <ul className="cv-inline-stack">
              {resume.languages.map((item) => (
                <li key={item.language}>
                  {item.language}: {item.level}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section
          className="cv-section cv-section-ecosystem"
          aria-labelledby="cv-ecosystem-heading"
        >
          <h2 id="cv-ecosystem-heading">{copy.ecosystemHeading}</h2>
          <div className="cv-live-groups">
            {LIVE_SITE_GROUP_ORDER.map((category) => {
              const groupSites = getLiveSitesByCategory(category);
              const groupLabel = copy.ecosystemGroups[category];

              return (
                <div className="cv-live-group" key={category}>
                  <h3 className="cv-live-group-title">
                    {groupLabel} ({groupSites.length})
                  </h3>
                  <ul className="cv-live-grid">
                    {groupSites.map((site) => (
                      <li key={site.url}>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <strong>{site.name}</strong>
                          <span>{getSubdomainHost(site.url)}</span>
                          <span className="sr-only">{copy.newTabSr}</span>
                        </a>
                        <p>{site.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </article>

      <Spotlight
        className="article-cta-box cv-cta-footer no-print"
        size={440}
        intensity={0.12}
      >
        <p className="eyebrow">{copy.ctaEyebrow}</p>
        <h2>{copy.ctaTitle}</h2>
        <p>{copy.ctaDesc}</p>
        <div className="actions">
          <Link className="button primary" href="/projetos">
            <FileText size={16} aria-hidden="true" />
            <span>{copy.ctaProjects}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            className="button secondary"
            href={profile.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={16} aria-hidden="true" />
            <span>{copy.ctaCode}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">{copy.newTabSr}</span>
          </a>
          <Link className="button secondary" href="/#contact">
            <Mail size={16} aria-hidden="true" />
            <span>{copy.ctaContact}</span>
          </Link>
        </div>
      </Spotlight>
    </div>
  );
}
