import { fireEvent, render, screen } from "@testing-library/react";
import { Studio3D } from "../index";
import { World3DProvider } from "@/components/World3D/World3DContext";
import { profile, projects } from "@/lib/portfolio";

describe("Studio3D", () => {
  it("switches projects in the 3D dock, updates case-study and WhatsApp links, and toggles 3D toolbar states", () => {
    render(
      <World3DProvider>
        <Studio3D />
      </World3DProvider>,
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Explore o ecossistema em 3D real/i,
      }),
    ).toBeInTheDocument();

    // Default project is Toolspace
    expect(
      screen.getByRole("link", { name: /Ver estudo de caso/i }),
    ).toHaveAttribute("href", "/projetos/toolspace");

    // Switch to Aura UI via the dock
    const auraButton = screen.getByRole("button", { name: /Aura UI/i });
    fireEvent.click(auraButton);
    expect(auraButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("link", { name: /Ver estudo de caso/i }),
    ).toHaveAttribute("href", "/projetos/aura-ui");

    const whatsappLink = screen.getByRole("link", {
      name: /Orçar projeto 3D no WhatsApp/i,
    });
    expect(whatsappLink.getAttribute("href")).toContain(profile.whatsapp);
    expect(decodeURIComponent(whatsappLink.getAttribute("href") ?? "")).toContain(
      "Aura UI",
    );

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

  it("supports locked single-project mode for case study pages", () => {
    const target = projects[2];
    render(
      <World3DProvider>
        <Studio3D lockedProjectSlug={target.slug} />
      </World3DProvider>,
    );

    expect(
      screen.queryByRole("group", { name: /Selecionar projeto no Estúdio 3D/i }),
    ).toBeNull();
    expect(screen.getByText(target.name)).toBeInTheDocument();
  });
});
