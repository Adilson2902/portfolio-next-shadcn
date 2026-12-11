import {
  getLiveProjects,
  getLiveSitesByCategory,
  getProjectBySlug,
  getSubdomainHost,
  liveSites,
  profile,
  projects,
  resume,
  type LiveSiteCategory,
  type Project,
} from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";

const LIVE_SITE_GROUPS: ReadonlyArray<{
  category: LiveSiteCategory;
  label: string;
}> = [
  { category: "product", label: "Produtos & Apps" },
  { category: "vertical", label: "Verticais & 3D" },
  { category: "hub", label: "Hubs & Atalhos" },
];

export function Resume() {
  const featuredProjects = resume.featuredProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => Boolean(project));

  const liveVerticals = getLiveProjects().filter(
    (project) => !resume.featuredProjectSlugs.includes(project.slug),
  );

  const studyProjects = projects.filter((project) => project.status === "paused");

  return (
    <article className="print-resume" aria-label="Currículo para impressão">
      <header>
        <p className="resume-name">{profile.name}</p>
        <p className="resume-headline">{resume.headline}</p>
        <p className="resume-contact-line">
          {resume.locationLabel} · {profile.email} · {profile.professionalEmail}{" "}
          · {profile.phone}
        </p>
        <p className="resume-links-line">
          <a href={profile.site}>{profile.site}</a> ·{" "}
          <a href={profile.linkedin}>
            {profile.linkedin.replace("https://www.", "")}
          </a>{" "}
          ·{" "}
          <a href={profile.github}>
            {profile.github.replace("https://", "")}
          </a>
        </p>
      </header>

      <section>
        <h2>Resumo profissional</h2>
        <p>{resume.summaryPt}</p>
      </section>

      <section>
        <h2>Stack técnica</h2>
        <ul className="resume-skills-list">
          {resume.skillCategories.map((category) => (
            <li key={category.label}>
              <strong>{category.label}:</strong> {category.items.join(" · ")}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Projetos em produção em destaque (6)</h2>
        <div className="resume-flagship-grid">
          {featuredProjects.map((project) => (
            <div className="resume-project" key={project.slug}>
              <div className="resume-project-row">
                <h3>{project.name}</h3>
                <a href={project.url}>{project.url}</a>
              </div>
              <p className="resume-project-role-line">{project.role}</p>
              <ul className="resume-bullets">
                {project.verifiableHighlights.slice(0, 2).map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="resume-stack">
                Stack: {project.stack.join(" · ")}
                {project.repoUrl ? (
                  <>
                    {" "}
                    · Repo:{" "}
                    <a href={project.repoUrl}>
                      {project.repoUrl.replace("https://", "")}
                    </a>
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </div>

        <div className="resume-project resume-project-oss">
          <div className="resume-project-row">
            <h3>{resume.portfolioProjectNote.name}</h3>
            <a href={resume.portfolioProjectNote.repoUrl}>
              {resume.portfolioProjectNote.repoUrl}
            </a>
          </div>
          <p>{resume.portfolioProjectNote.summaryPt}</p>
          <p className="resume-stack">
            Stack: {resume.portfolioProjectNote.stack.join(" · ")}
          </p>
        </div>

        {liveVerticals.length > 0 ? (
          <div className="resume-studies">
            <h3>Verticais especializadas em produção ({liveVerticals.length})</h3>
            <ul className="resume-compact-grid">
              {liveVerticals.map((project) => (
                <li key={project.slug}>
                  <strong>{project.name}</strong> ({project.stack.join(", ")}):{" "}
                  <a href={project.url}>{project.url}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {studyProjects.length > 0 ? (
          <div className="resume-studies">
            <h3>Estudos arquiteturais documentados ({studyProjects.length})</h3>
            <ul className="resume-compact-grid">
              {studyProjects.map((project) => {
                const caseUrl = toCanonicalUrl(`/projetos/${project.slug}`);
                return (
                  <li key={project.slug}>
                    <strong>{project.name}</strong> ({project.stack.join(", ")}
                    ): <a href={caseUrl}>{caseUrl}</a>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </section>

      <section>
        <h2>Trajetória recente (2025–2026)</h2>
        {resume.trajectoryHighlights.map((item) => (
          <div className="resume-trajectory" key={item.title}>
            <h3>
              {item.period} · {item.title}
            </h3>
            <p>{item.summary}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Ecossistema completo no ar ({liveSites.length} subdomínios HTTPS)</h2>
        <div className="resume-ecosystem-groups">
          {LIVE_SITE_GROUPS.map(({ category, label }) => {
            const sites = getLiveSitesByCategory(category);
            return (
              <div className="resume-ecosystem-group" key={category}>
                <h3>
                  {label} ({sites.length})
                </h3>
                <ul className="resume-ecosystem-list">
                  {sites.map((site) => (
                    <li key={site.url}>
                      <a href={site.url}>
                        <strong>{site.name}</strong> —{" "}
                        {getSubdomainHost(site.url)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {resume.experience.length > 0 ? (
        <section>
          <h2>Experiência profissional</h2>
          {resume.experience.map((exp) => (
            <div
              className="resume-project"
              key={`${exp.company}-${exp.role}-${exp.period}`}
            >
              <h3>
                {exp.role} · {exp.company} ({exp.period})
              </h3>
              <ul className="resume-bullets">
                {exp.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}

      {resume.education.length > 0 ? (
        <section>
          <h2>Formação acadêmica</h2>
          <ul className="resume-bullets">
            {resume.education.map((edu) => (
              <li key={`${edu.institution}-${edu.degree}`}>
                <strong>{edu.degree}</strong> — {edu.institution} ({edu.period})
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {resume.languages.length > 0 ? (
        <section>
          <h2>Idiomas</h2>
          <p>
            {resume.languages
              .map((item) => `${item.language}: ${item.level}`)
              .join(" · ")}
          </p>
        </section>
      ) : null}
    </article>
  );
}
