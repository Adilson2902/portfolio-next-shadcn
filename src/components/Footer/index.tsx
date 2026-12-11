import Link from "next/link";
import { profile, projects } from "@/lib/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer section-shell no-print">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link href="/#home" className="wordmark">
            a<span>.</span>
          </Link>
          <p className="site-footer-tagline">{profile.headline}</p>
          <p className="site-footer-copy">
            © {new Date().getFullYear()} Adilson Adriano. Next.js · Three.js ·
            Cloudflare Pages
          </p>
        </div>

        <div className="site-footer-col">
          <h3>Carreira &amp; Portfólio</h3>
          <ul>
            <li>
              <Link href="/curriculo">Currículo / CV (Web + PDF)</Link>
            </li>
            <li>
              <Link href="/projetos">Estudos de Caso</Link>
            </li>
            <li>
              <Link href="/#studio-3d">Estúdio 3D Interativo</Link>
            </li>
            <li>
              <Link href="/#stack">Stack Técnica</Link>
            </li>
            <li>
              <Link href="/#contact">Contato &amp; Recrutamento</Link>
            </li>
            <li>
              <Link href="/servicos">Serviços &amp; Consultoria</Link>
            </li>
          </ul>
        </div>

        <div className="site-footer-col">
          <h3>Projetos</h3>
          <ul>
            <li>
              <Link href="/projetos">Ver todos os projetos</Link>
            </li>
            {projects.slice(0, 5).map((project) => (
              <li key={project.slug}>
                <Link href={`/projetos/${project.slug}`}>{project.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer-col">
          <h3>Conteúdo &amp; Perfis</h3>
          <ul>
            <li>
              <Link href="/blog">Guias &amp; Artigos</Link>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={profile.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Código deste portfólio <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href="/feed.xml">Feed RSS</a>
            </li>
            <li>
              <a href="/llms.txt">llms.txt</a>
            </li>
            <li>
              <a href="/sitemap.xml">sitemap.xml</a>
            </li>
            <li>
              <Link href="/#home">Voltar ao início ↑</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
