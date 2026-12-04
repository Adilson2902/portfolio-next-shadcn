import Link from "next/link";

const navLinks = [
  { href: "/#studio-3d", label: "Estúdio 3D" },
  { href: "/projetos", label: "Projetos" },
  { href: "/servicos", label: "Serviços" },
  { href: "/#solutions", label: "Simulador" },
  { href: "/blog", label: "Artigos" },
];

export function Navbar() {
  return (
    <header className="site-header">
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
            aria-label="Vamos conversar"
          >
            Vamos conversar <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
