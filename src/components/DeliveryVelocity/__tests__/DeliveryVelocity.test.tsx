import { fireEvent, render, screen } from "@testing-library/react";
import DeliveryVelocity from "../index";
import { profile } from "@/lib/portfolio";

describe("DeliveryVelocity", () => {
  it("renders the engineering & quality headline, AI tooling badges, and GitHub/CV actions", () => {
    render(<DeliveryVelocity />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Velocidade com IA/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByText("Cursor").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Claude").length).toBeGreaterThan(0);
    expect(screen.getAllByText("ChatGPT / OpenAI").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Google Gemini").length).toBeGreaterThan(0);

    expect(
      screen.getByRole("link", { name: /Inspecionar código no GitHub/i }),
    ).toHaveAttribute("href", profile.githubRepo);
    expect(
      screen.getByRole("link", { name: /Ver Currículo/i }),
    ).toHaveAttribute("href", "/curriculo");
  });

  it("switches engineering stages interactively and uses Cloudflare Pages (not stale vercel --prod)", () => {
    render(<DeliveryVelocity />);

    const scopeButton = screen.getByRole("button", {
      name: /01.*Arquitetura & Contratos Tipados/i,
    });
    const deployButton = screen.getByRole("button", {
      name: /04.*Exportação Estática & Edge CDN/i,
    });

    fireEvent.click(scopeButton);
    expect(scopeButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(/Contratos de dados unificados em src\/lib\/portfolio\.ts/i),
    ).toBeInTheDocument();

    fireEvent.click(deployButton);
    expect(deployButton).toHaveAttribute("aria-pressed", "true");
    expect(scopeButton).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText(/Cloudflare Pages deploy: adilson\.toolspace\.com\.br/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/vercel --prod/i)).toBeNull();
  });
});
