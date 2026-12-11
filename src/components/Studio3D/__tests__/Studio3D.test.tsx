import { fireEvent, render, screen, within } from "@testing-library/react";
import { Studio3D } from "../index";
import { World3DProvider } from "@/components/World3D/World3DContext";
import {
  getFeaturedProjects,
  getSubdomainHost,
  projects,
} from "@/lib/portfolio";

describe("Studio3D", () => {
  it("defaults to Destaques (6) dock, switches to ide/game3d sculptures, expands to Todos (18), and toggles 3D toolbar states", () => {
    render(
      <World3DProvider>
        <Studio3D />
      </World3DProvider>,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Inspecione a arquitetura em 3D real/i,
      }),
    ).toBeInTheDocument();

    const featured = getFeaturedProjects();
    expect(featured).toHaveLength(6);

    const featuredScopeBtn = screen.getByRole("button", {
      name: /Destaques \(6\)/i,
    });
    const allScopeBtn = screen.getByRole("button", {
      name: /Todos os projetos \(18\)/i,
    });
    expect(featuredScopeBtn).toHaveAttribute("aria-pressed", "true");
    expect(allScopeBtn).toHaveAttribute("aria-pressed", "false");

    const dock = screen.getByRole("group", {
      name: /Selecionar projeto no Estúdio 3D/i,
    });
    expect(within(dock).getAllByRole("button")).toHaveLength(6);

    // Default project is Toolspace (live flagship)
    const toolspace = projects[0];
    expect(screen.getByText(toolspace.role)).toBeInTheDocument();
    expect(
      screen.getByText(toolspace.architectureDecisions[0]),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Ver estudo de caso/i }),
    ).toHaveAttribute("href", "/projetos/toolspace");
    expect(
      screen.getByRole("link", { name: /Demo ao vivo/i }),
    ).toHaveAttribute("href", toolspace.url);
    expect(
      screen.getByRole("link", {
        name: new RegExp(getSubdomainHost(toolspace.url)),
      }),
    ).toHaveAttribute("href", toolspace.url);

    // Switch to toolspaceDev (ide) via the dock
    const devProject = projects.find((p) => p.slug === "toolspace-dev")!;
    const devButton = within(dock).getByRole("button", {
      name: /toolspaceDev/i,
    });
    fireEvent.click(devButton);
    expect(devButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(devProject.role)).toBeInTheDocument();
    expect(screen.getByText("ide://kanban")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /dev\.toolspace\.com\.br/i }),
    ).toHaveAttribute("href", devProject.url);

    // Switch to Valen Rush (game3d) via the dock
    const valenProject = projects.find((p) => p.slug === "valen-rush")!;
    const valenButton = within(dock).getByRole("button", {
      name: /Valen Rush/i,
    });
    fireEvent.click(valenButton);
    expect(valenButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(valenProject.role)).toBeInTheDocument();
    expect(screen.getByText("arpg://3d")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /valenrush\.toolspace\.com\.br/i }),
    ).toHaveAttribute("href", valenProject.url);

    // Expand dock to all 18 projects and select Toolspace FIPE 3D
    fireEvent.click(allScopeBtn);
    expect(allScopeBtn).toHaveAttribute("aria-pressed", "true");
    expect(within(dock).getAllByRole("button")).toHaveLength(18);
    const fipeButton = within(dock).getByRole("button", {
      name: /Toolspace FIPE 3D/i,
    });
    fireEvent.click(fipeButton);
    expect(fipeButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("link", { name: /fipe\.toolspace\.com\.br/i }),
    ).toHaveAttribute("href", "https://fipe.toolspace.com.br");

    // Switching back to Destaques (6) restores a visible featured project selection
    fireEvent.click(featuredScopeBtn);
    expect(within(dock).getAllByRole("button")).toHaveLength(6);
    expect(
      within(dock).getByRole("button", { name: /www\.toolspace\.com\.br/i }),
    ).toHaveAttribute("aria-pressed", "true");

    // Toggle toolbar controls
    const orbitBtn = screen.getByRole("button", { name: /Auto-Órbita/i });
    const xrayBtn = screen.getByRole("button", { name: /Raio-X/i });
    const explodeBtn = screen.getByRole("button", { name: /Explodir 3D/i });

    expect(orbitBtn).toHaveAttribute("aria-pressed", "true");
    expect(xrayBtn).toHaveAttribute("aria-pressed", "false");
    expect(explodeBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(orbitBtn);
    fireEvent.click(xrayBtn);
    fireEvent.click(explodeBtn);

    expect(orbitBtn).toHaveAttribute("aria-pressed", "false");
    expect(xrayBtn).toHaveAttribute("aria-pressed", "true");
    expect(explodeBtn).toHaveAttribute("aria-pressed", "true");

    // Reset restores defaults
    fireEvent.click(screen.getByRole("button", { name: /Resetar cena 3D/i }));
    expect(orbitBtn).toHaveAttribute("aria-pressed", "true");
    expect(xrayBtn).toHaveAttribute("aria-pressed", "false");
    expect(explodeBtn).toHaveAttribute("aria-pressed", "false");

    // Non-WebGL jsdom renders fallback 3D preview cleanly
    expect(
      screen.getByText(/Visualização 3D em CSS otimizada para este dispositivo/i),
    ).toBeInTheDocument();
  });

  it("supports locked single-project mode for case study pages including ide and game3d projects", () => {
    const target = projects.find((p) => p.slug === "toolspace-dev")!;
    render(
      <World3DProvider>
        <Studio3D lockedProjectSlug={target.slug} />
      </World3DProvider>,
    );

    expect(
      screen.queryByRole("group", { name: /Selecionar projeto no Estúdio 3D/i }),
    ).toBeNull();
    expect(screen.getByText(target.name)).toBeInTheDocument();
    expect(
      screen.getAllByText(/dev\.toolspace\.com\.br/i).length,
    ).toBeGreaterThanOrEqual(1);
  });
});
