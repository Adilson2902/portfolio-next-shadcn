import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Projects from "../index";
import {
  getFeaturedProjects,
  getLiveProjects,
  getSubdomainHost,
  profile,
  projects,
} from "@/lib/portfolio";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

describe("Projects", () => {
  it("defaults to Destaques showing the 6 flagship live projects, subdomain badges, bespoke 3D previews, and open-source card", () => {
    render(<Projects />);
    const featured = getFeaturedProjects();
    const paused = projects.filter((p) => p.status === "paused");

    expect(featured).toHaveLength(6);

    const featuredButton = screen.getByRole("button", { name: /Destaques/i });
    expect(featuredButton).toHaveAttribute("aria-pressed", "true");

    featured.forEach((p) => {
      const host = getSubdomainHost(p.url);
      expect(
        screen.getByRole("heading", { level: 3, name: p.name }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", {
          name: new RegExp(`Demo ao vivo.*${escapeRegExp(p.name)}`),
        }),
      ).toHaveAttribute("href", p.url);
      expect(
        screen.getByRole("link", {
          name: new RegExp(escapeRegExp(host)),
        }),
      ).toHaveAttribute("href", p.url);
      if (p.repoUrl) {
        expect(
          screen.getByRole("link", {
            name: new RegExp(`Código.*${escapeRegExp(p.name)}`),
          }),
        ).toHaveAttribute("href", p.repoUrl);
      }
    });

    // Bespoke 3D preview chrome labels & floating pills for new ide and game3d types
    expect(screen.getByText("ide://kanban")).toBeInTheDocument();
    expect(screen.getByText("arpg://3d")).toBeInTheDocument();
    expect(screen.getByText("sim://br")).toBeInTheDocument();
    expect(screen.getByText("Rust · PR")).toBeInTheDocument();
    expect(screen.getAllByText("3D / 60fps").length).toBeGreaterThanOrEqual(2);

    paused.forEach((p) => {
      expect(
        screen.queryByRole("heading", { level: 3, name: p.name }),
      ).toBeNull();
    });

    // Open-source portfolio card links to verified GitHub repo and /curriculo
    expect(
      screen.getByRole("link", { name: /Ver código no GitHub/i }),
    ).toHaveAttribute("href", profile.githubRepo);
    expect(
      screen.getByRole("link", { name: /Ver Currículo \/ CV/i }),
    ).toHaveAttribute("href", "/curriculo");
    // No agency WhatsApp spam on cards
    expect(screen.queryByText(/Quero algo nesse estilo/i)).toBeNull();
  });

  it("switches across Em produção (14), 3D & Jogos (5), Hubs & Verticais (7), Estudos (4), and Todos (18) cleanly", async () => {
    render(<Projects />);

    const liveButton = screen.getByRole("button", { name: /Em produção/i });
    const games3dButton = screen.getByRole("button", { name: /3D & Jogos/i });
    const hubsButton = screen.getByRole("button", {
      name: /Hubs & Verticais/i,
    });
    const studiesButton = screen.getByRole("button", { name: /Estudos/i });
    const allButton = screen.getByRole("button", { name: /Todos/i });

    const live = getLiveProjects();
    const paused = projects.filter((p) => p.status === "paused");
    expect(live).toHaveLength(14);
    expect(paused).toHaveLength(4);

    // Em produção -> 14 live standalone subdomain projects
    fireEvent.click(liveButton);
    expect(liveButton).toHaveAttribute("aria-pressed", "true");
    live.forEach((p) => {
      expect(
        screen.getByRole("heading", { level: 3, name: p.name }),
      ).toBeInTheDocument();
    });

    // 3D & Jogos -> 5 projects
    fireEvent.click(games3dButton);
    expect(games3dButton).toHaveAttribute("aria-pressed", "true");
    for (const name of [
      "Aura UI",
      "Valen Rush",
      "VidaSim",
      "Toolspace FIPE 3D",
      "Toolspace Fitness 3D",
    ]) {
      expect(
        screen.getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument();
    }
    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { level: 3, name: "toolspaceDev" }),
      ).toBeNull();
    });

    // Hubs & Verticais -> 7 projects
    fireEvent.click(hubsButton);
    expect(hubsButton).toHaveAttribute("aria-pressed", "true");
    for (const name of [
      "Toolspace",
      "toolspaceMed (Medicina IA)",
      "Toolspace ENEM",
      "Toolspace Residência",
      "Toolspace Crédito",
      "Toolspace Energia",
      "Toolspace MEI",
    ]) {
      expect(
        screen.getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument();
    }
    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { level: 3, name: "Valen Rush" }),
      ).toBeNull();
    });

    // Estudos -> 4 paused studies
    fireEvent.click(studiesButton);
    expect(studiesButton).toHaveAttribute("aria-pressed", "true");
    paused.forEach((p) => {
      expect(
        screen.getByRole("heading", { level: 3, name: p.name }),
      ).toBeInTheDocument();
    });
    expect(screen.getAllByText("Arquitetura documentada")).toHaveLength(
      paused.length,
    );

    // Todos -> all 18 projects
    fireEvent.click(allButton);
    expect(allButton).toHaveAttribute("aria-pressed", "true");
    projects.forEach((p) => {
      expect(
        screen.getByRole("heading", { level: 3, name: p.name }),
      ).toBeInTheDocument();
    });
  });
});
