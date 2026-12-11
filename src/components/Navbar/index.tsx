import Link from "next/link";

const navLinks = [
  { href: "/curriculo", label: "Currículo" },
  { href: "/projetos", label: "Projetos" },
  { href: "/#studio-3d", label: "Estúdio 3D" },
  { href: "/#stack", label: "Stack" },
  { href: "/blog", label: "Artigos" },
  { href: "/servicos", label: "Serviços" },
];

export function Navbar() {
  return (
    <header className="site-header no-print">
      <div className="header-inner">
        <Link
          href="/#home"
          className="wordmark"
          aria-label="Adilson Adriano — início"
        >
          a<span>.</span>
        </Link>
        <nav aria-label="Navegação principal">
          <div className="nav-links-scroll">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/#contact"
            className="nav-contact"
            aria-label="Contato"
          >
            Contato <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
