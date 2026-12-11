import { render, screen, fireEvent } from "@testing-library/react";
import { Hero } from "../index";
import { profile } from "@/lib/portfolio";

describe("Hero", () => {
  it("presents a single primary heading, engineer positioning, and 2 primary CTAs to CV and projects", () => {
    render(<Hero />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      profile.name,
    );
    expect(screen.getByText(/Maceió, AL — Brasil · Remoto/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Ver Currículo \/ CV/i }),
    ).toHaveAttribute("href", "/curriculo");
    expect(
      screen.getByRole("link", { name: /Explorar Projetos/i }),
    ).toHaveAttribute("href", "#projects");
    // No sales WhatsApp button above the fold
    expect(screen.queryByRole("link", { name: /Orçamento no WhatsApp/i })).toBeNull();
  });

  it("exposes verified GitHub, LinkedIn, and Contact routes", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      profile.github,
    );
    expect(screen.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    expect(screen.getByRole("link", { name: /Contato/i })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("renders portrait framing cleanly with external meta strip and stack icons", () => {
    const { container } = render(<Hero />);
    expect(screen.getByAltText("Adilson Adriano")).toBeInTheDocument();

    const metaStrip = container.querySelector(".hero-portrait-meta");
    expect(metaStrip).not.toBeNull();
    expect(metaStrip).toHaveTextContent("Disponível · Remoto");
    expect(metaStrip).toHaveTextContent("22 subdomínios · +400 ferramentas");

    // Ensure portrait frame itself does not contain floating badges
    const portraitFrame = container.querySelector(".portrait-frame");
    expect(portraitFrame?.querySelector(".hero-portrait-meta")).toBeNull();

    const techPills = container.querySelectorAll(".portrait-tech-pill");
    expect(techPills).toHaveLength(6);
    for (const pill of techPills) {
      expect(pill.querySelector("svg")).toBeInTheDocument();
    }
  });

  it("opens print only after the visitor clicks the print PDF button", () => {
    const print = jest.spyOn(window, "print").mockImplementation(() => {});
    render(<Hero />);
    expect(print).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole("button", { name: /Salvar currículo em PDF/ }),
    );
    expect(print).toHaveBeenCalledTimes(1);
    print.mockRestore();
  });
});
