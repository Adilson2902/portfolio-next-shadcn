import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LiveSites from "../index";
import {
  getLiveSitesByCategory,
  getSubdomainHost,
  liveSites,
} from "@/lib/portfolio";

describe("LiveSites", () => {
  it("renders all 22 verified live subdomains by default with browser bar, category chips, and HTTPS links", () => {
    const { container } = render(<LiveSites />);

    expect(liveSites).toHaveLength(22);
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Ecossistema Completo.*22 Subdomínios no Ar/i,
      }),
    ).toBeInTheDocument();

    const allTab = screen.getByRole("button", { name: /Todos.*22/i });
    expect(allTab).toHaveAttribute("aria-pressed", "true");

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(liveSites.length);
    expect(container.querySelectorAll(".live-browser-bar")).toHaveLength(
      liveSites.length,
    );
    expect(container.querySelectorAll(".live-category-chip")).toHaveLength(
      liveSites.length,
    );

    liveSites.forEach((site) => {
      const host = getSubdomainHost(site.url);
      const heading = screen.getByRole("heading", {
        level: 3,
        name: site.name,
      });
      const link = heading.closest("a");
      expect(link).not.toBeNull();
      expect(link).toHaveAttribute("href", site.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(screen.getByText(host)).toBeInTheDocument();
    });

    expect(
      screen.getByRole("link", { name: /toolspaceDev/i }),
    ).toHaveAttribute("href", "https://dev.toolspace.com.br");
    expect(
      screen.getByRole("link", { name: /Valen Rush/i }),
    ).toHaveAttribute("href", "https://valenrush.toolspace.com.br");
  });

  it("filters across Produtos & Apps (7), Verticais & 3D (8), Hubs & Atalhos (7), and back to Todos (22)", async () => {
    render(<LiveSites />);

    const allTab = screen.getByRole("button", { name: /Todos.*22/i });
    const productsTab = screen.getByRole("button", {
      name: /Produtos & Apps.*7/i,
    });
    const verticalsTab = screen.getByRole("button", {
      name: /Verticais & 3D.*8/i,
    });
    const hubsTab = screen.getByRole("button", {
      name: /Hubs & Atalhos.*7/i,
    });

    fireEvent.click(productsTab);
    expect(productsTab).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(screen.getAllByRole("link")).toHaveLength(
        getLiveSitesByCategory("product").length,
      );
    });
    expect(screen.getByText("dev.toolspace.com.br")).toBeInTheDocument();
    expect(screen.queryByText("clt.toolspace.com.br")).toBeNull();

    fireEvent.click(verticalsTab);
    expect(verticalsTab).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(screen.getAllByRole("link")).toHaveLength(
        getLiveSitesByCategory("vertical").length,
      );
    });
    expect(screen.getByText("fipe.toolspace.com.br")).toBeInTheDocument();
    expect(screen.getByText("medicina.toolspace.com.br")).toBeInTheDocument();

    fireEvent.click(hubsTab);
    expect(hubsTab).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(screen.getAllByRole("link")).toHaveLength(
        getLiveSitesByCategory("hub").length,
      );
    });
    expect(screen.getByText("clt.toolspace.com.br")).toBeInTheDocument();
    expect(screen.getByText("jogos.toolspace.com.br")).toBeInTheDocument();

    fireEvent.click(allTab);
    expect(allTab).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => {
      expect(screen.getAllByRole("link")).toHaveLength(22);
    });
  });
});
