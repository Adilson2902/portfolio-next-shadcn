import Link from "next/link";
import { profile, projects } from "@/lib/portfolio";
import { services } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="site-footer section-shell">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link href="/#home" className="wordmark">
            a<span>.</span>
          </Link>
          <p className="site-footer-tagline">
            Sites comerciais, sistemas web, calculadoras online, apps mobile e
            experiências 3D com Three.js.
          </p>
          <p className="site-footer-copy">
            © {new Date().getFullYear()} Adilson Adriano. Next.js · Three.js ·
            Cloudflare Pages
          </p>
        </div>

        <div className="site-footer-col">
          <h3>Serviços</h3>
          <ul>
            <li>
              <Link href="/servicos">Todos os serviços</Link>
            </li>
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link href={`/servicos/${service.slug}`}>
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer-col">
          <h3>Estudos de caso</h3>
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
          <h3>Conteúdo &amp; Canais</h3>
          <ul>
            <li>
              <Link href="/blog">Guias &amp; Artigos</Link>
            </li>
            <li>
              <a href="/feed.xml">Feed RSS</a>
            </li>
            <li>
              <a href="/llms.txt">llms.txt</a>
            </li>
            <li>
              <a href="/llms-full.txt">llms-full.txt</a>
            </li>
            <li>
              <a href="/sitemap.xml">sitemap.xml</a>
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
              <a href="#home">Voltar ao início ↑</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
