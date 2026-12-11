import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Resume } from "../index";
import {
  ResumePageView,
  buildAtsPlainText,
  getAtsFilename,
} from "../ResumePageView";
import {
  getFeaturedProjects,
  getLiveProjects,
  getSubdomainHost,
  liveSites,
  profile,
  projects,
  resume,
} from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";

const FORBIDDEN_FABRICATIONS =
  /200%|500\+|150%|35%|60%|50k|999\+|Wiipo|ImuneKids|2021 - Atual|2019 - 2021/i;

describe("Printable résumé (Home)", () => {
  it("uses live project URLs for all 14 live projects, case-study URLs for paused studies, grouped skills, and all 22 subdomains", () => {
    const { container } = render(<Resume />);
    expect(container.firstChild).toHaveClass("print-resume");
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    expect(container.querySelector(".resume-name")).toHaveTextContent(
      profile.name,
    );
    expect(container).toHaveTextContent(resume.headline);
    expect(container).toHaveTextContent(resume.summaryPt);
    expect(container).toHaveTextContent("Maceió, AL");
    expect(container).toHaveTextContent("Rust");
    expect(container).toHaveTextContent(profile.email);
    expect(container).toHaveTextContent(profile.professionalEmail);

    resume.skillCategories.forEach((category) => {
      expect(container).toHaveTextContent(category.label);
    });

    projects.forEach((p) => {
      const expectedHref =
        p.status === "live" ? p.url : toCanonicalUrl(`/projetos/${p.slug}`);
      expect(screen.getByRole("link", { name: expectedHref })).toHaveAttribute(
        "href",
        expectedHref,
      );
    });

    liveSites.forEach((site) => {
      expect(container).toHaveTextContent(getSubdomainHost(site.url));
    });

    expect(
      screen.getByRole("link", { name: /github\.com\/Adilson2902\/aura-ui-mcp/i }),
    ).toHaveAttribute("href", "https://github.com/Adilson2902/aura-ui-mcp");

    expect(
      screen.getByRole("link", { name: resume.portfolioProjectNote.repoUrl }),
    ).toHaveAttribute("href", resume.portfolioProjectNote.repoUrl);

    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    expect(
      screen.getByRole("link", { name: /github\.com\/Adilson2902$/i }),
    ).toHaveAttribute("href", profile.github);

    resume.trajectoryHighlights.forEach((item) => {
      expect(container).toHaveTextContent(item.title);
    });
  });

  it("omits optional sections when empty and never publishes fabricated metrics or conflicting job dates", () => {
    const { container } = render(<Resume />);
    expect(
      screen.queryByRole("heading", { name: /Experiência profissional/i }),
    ).toBeNull();
    expect(
      screen.queryByRole("heading", { name: /Formação acadêmica/i }),
    ).toBeNull();
    expect(screen.queryByRole("heading", { name: /Idiomas/i })).toBeNull();
    expect(container).not.toHaveTextContent(FORBIDDEN_FABRICATIONS);
  });
});

describe("ResumePageView (/curriculo/)", () => {
  const writeTextMock = jest.fn<Promise<void>, [string]>();

  beforeEach(() => {
    jest.clearAllMocks();
    writeTextMock.mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: writeTextMock },
    });
  });

  it("renders verified PT-BR ATS resume with all 6 flagships, 8 live verticals, open-source repo, and all 22 grouped subdomains", () => {
    const { container } = render(<ResumePageView />);

    expect(
      screen.getByRole("heading", { level: 1, name: profile.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(resume.headline)).toBeInTheDocument();
    expect(screen.getByText(resume.summaryPt)).toBeInTheDocument();
    expect(screen.getByText(profile.location)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: profile.email }),
    ).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(
      screen.getByRole("link", { name: profile.professionalEmail }),
    ).toHaveAttribute("href", `mailto:${profile.professionalEmail}`);
    expect(
      screen.getByRole("link", { name: /github\.com\/Adilson2902\/aura-ui-mcp/i }),
    ).toHaveAttribute("href", "https://github.com/Adilson2902/aura-ui-mcp");

    resume.coreDifferentialsPt.forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });

    resume.skillCategories.forEach((category) => {
      expect(
        screen.getByRole("heading", { level: 3, name: category.label }),
      ).toBeInTheDocument();
    });

    getFeaturedProjects().forEach((project) => {
      expect(
        screen.getByRole("heading", { level: 3, name: project.name }),
      ).toBeInTheDocument();
    });

    const liveVerticals = getLiveProjects().filter((p) => !p.featured);
    expect(liveVerticals).toHaveLength(8);
    liveVerticals.forEach((vertical) => {
      expect(
        screen.getByRole("heading", { level: 3, name: vertical.name }),
      ).toBeInTheDocument();
    });

    expect(
      screen.getByRole("heading", {
        level: 3,
        name: resume.portfolioProjectNote.name,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 3, name: /Produtos & Apps \(7\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: /Verticais & 3D \(8\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: /Hubs & Atalhos \(7\)/i }),
    ).toBeInTheDocument();

    liveSites.forEach((site) => {
      expect(container).toHaveTextContent(site.name);
      expect(container).toHaveTextContent(getSubdomainHost(site.url));
    });

    // Empty optional sections stay hidden
    expect(
      screen.queryByRole("heading", { name: /Experiência Profissional/i }),
    ).toBeNull();
    expect(
      screen.queryByRole("heading", { name: /Formação Acadêmica/i }),
    ).toBeNull();
    expect(screen.queryByRole("heading", { name: /Idiomas/i })).toBeNull();

    // Anti-fabrication guardrail
    expect(container).not.toHaveTextContent(FORBIDDEN_FABRICATIONS);
  });

  it("switches cleanly between PT-BR and EN using verified resume fields", () => {
    const { container } = render(<ResumePageView />);

    const enButton = screen.getByRole("button", { name: "EN" });
    const ptButton = screen.getByRole("button", { name: "PT-BR" });

    expect(ptButton).toHaveAttribute("aria-pressed", "true");
    expect(enButton).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(enButton);

    expect(enButton).toHaveAttribute("aria-pressed", "true");
    expect(ptButton).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(resume.headlineEn)).toBeInTheDocument();
    expect(screen.getByText(resume.summaryEn)).toBeInTheDocument();
    resume.coreDifferentialsEn.forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
    expect(
      screen.getByRole("heading", { level: 2, name: "Professional Summary" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Technical Stack" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Specialized Live Verticals (8)",
      }),
    ).toBeInTheDocument();
    expect(container).not.toHaveTextContent(FORBIDDEN_FABRICATIONS);

    fireEvent.click(ptButton);
    expect(screen.getByText(resume.headline)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Resumo Profissional" }),
    ).toBeInTheDocument();
  });

  it("triggers window.print and copies email & ATS summary cleanly in active language", async () => {
    render(<ResumePageView />);

    fireEvent.click(
      screen.getByRole("button", { name: /Imprimir \/ Salvar PDF/i }),
    );
    expect(window.print).toHaveBeenCalledTimes(1);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Copiar e-mail/i }));
    });
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith(profile.email);
    });
    expect(
      screen.getByRole("button", { name: /E-mail copiado!/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "EN" }));

    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", { name: /Copy ATS summary/i }),
      );
    });
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenLastCalledWith(buildAtsPlainText("en"));
    });
    expect(
      screen.getByRole("button", { name: /ATS summary copied!/i }),
    ).toBeInTheDocument();
  });

  it("downloads a client-side ATS .txt Blob in PT-BR and EN with localized filenames", async () => {
    const createObjectURL = jest.fn<string, [Blob | MediaSource]>(
      () => "blob:mock-ats-url",
    );
    const revokeObjectURL = jest.fn();
    const originalCreate = URL.createObjectURL;
    const originalRevoke = URL.revokeObjectURL;

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      writable: true,
      value: createObjectURL,
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      writable: true,
      value: revokeObjectURL,
    });

    const clickedAnchors: Array<{ download: string; href: string }> = [];
    const clickSpy = jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        clickedAnchors.push({ download: this.download, href: this.href });
      });

    try {
      render(<ResumePageView />);

      fireEvent.click(
        screen.getByRole("button", { name: /Baixar ATS \(\.txt\)/i }),
      );

      expect(createObjectURL).toHaveBeenCalledTimes(1);
      expect(createObjectURL.mock.calls[0][0]).toBeInstanceOf(Blob);
      expect(clickedAnchors[0]).toEqual({
        download: getAtsFilename("pt"),
        href: "blob:mock-ats-url",
      });
      expect(getAtsFilename("pt")).toBe("Adilson-Adriano-Curriculo-ATS-PT.txt");
      expect(
        screen.getByRole("button", { name: /ATS \(\.txt\) baixado!/i }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "EN" }));
      fireEvent.click(
        screen.getByRole("button", { name: /Download ATS \(\.txt\)/i }),
      );

      expect(createObjectURL).toHaveBeenCalledTimes(2);
      expect(clickedAnchors[1]).toEqual({
        download: getAtsFilename("en"),
        href: "blob:mock-ats-url",
      });
      expect(getAtsFilename("en")).toBe("Adilson-Adriano-Resume-ATS-EN.txt");
      expect(
        screen.getByRole("button", { name: /ATS \(\.txt\) downloaded!/i }),
      ).toBeInTheDocument();

      await waitFor(() => {
        expect(revokeObjectURL).toHaveBeenCalledWith("blob:mock-ats-url");
      });
    } finally {
      clickSpy.mockRestore();
      Object.defineProperty(URL, "createObjectURL", {
        configurable: true,
        writable: true,
        value: originalCreate,
      });
      Object.defineProperty(URL, "revokeObjectURL", {
        configurable: true,
        writable: true,
        value: originalRevoke,
      });
    }
  });

  it("builds factual PT-BR and EN ATS plain-text summaries containing all 22 live subdomains without fabrications", () => {
    const ptText = buildAtsPlainText("pt");
    const enText = buildAtsPlainText("en");

    expect(ptText).toContain(profile.name.toUpperCase());
    expect(ptText).toContain(resume.headline);
    expect(ptText).toContain("Maceió, AL");
    expect(ptText).toContain("Rust");
    expect(ptText).toContain(profile.email);
    expect(ptText).toContain(profile.professionalEmail);
    expect(ptText).toContain("https://github.com/Adilson2902/aura-ui-mcp");
    expect(ptText).toContain(resume.portfolioProjectNote.repoUrl);
    expect(ptText).not.toMatch(FORBIDDEN_FABRICATIONS);

    liveSites.forEach((site) => {
      expect(ptText).toContain(site.url);
      expect(enText).toContain(site.url);
    });

    expect(enText).toContain(resume.headlineEn);
    expect(enText).toContain(resume.summaryEn);
    expect(enText).toContain("Maceió, AL — Brazil · Remote");
    expect(enText).toContain(profile.professionalEmail);
    expect(enText).toContain("TECHNICAL STACK");
    expect(enText).toContain("SPECIALIZED LIVE VERTICALS (8)");
    expect(enText).not.toMatch(FORBIDDEN_FABRICATIONS);
  });
});
