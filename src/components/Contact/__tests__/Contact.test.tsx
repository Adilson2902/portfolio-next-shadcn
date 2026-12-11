import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Contact from "../index";
import { contactIntents, profile } from "@/lib/portfolio";

describe("Contact", () => {
  it("defaults to Vaga / Recrutamento and updates mailto/WhatsApp links by selected intent", () => {
    render(<Contact />);

    const hiringButton = screen.getByRole("button", {
      name: /Vaga \/ Recrutamento/i,
    });
    expect(hiringButton).toHaveAttribute("aria-pressed", "true");

    const emailLink = screen.getByRole("link", { name: /Enviar e-mail/i });
    const whatsappLink = screen.getByRole("link", { name: /WhatsApp/i });

    expect(emailLink.getAttribute("href")).toContain(
      `mailto:${profile.email}?subject=`,
    );
    expect(
      decodeURIComponent(emailLink.getAttribute("href") ?? ""),
    ).toContain(contactIntents[0].emailSubject);
    expect(
      decodeURIComponent(whatsappLink.getAttribute("href") ?? ""),
    ).toContain(contactIntents[0].whatsappText);

    const consultingButton = screen.getByRole("button", {
      name: /Consultoria Técnica \/ UI 3D/i,
    });
    fireEvent.click(consultingButton);
    expect(consultingButton).toHaveAttribute("aria-pressed", "true");
    expect(hiringButton).toHaveAttribute("aria-pressed", "false");

    const consultingIntent = contactIntents.find(
      (item) => item.id === "consulting",
    )!;
    expect(
      decodeURIComponent(emailLink.getAttribute("href") ?? ""),
    ).toContain(consultingIntent.emailSubject);
    expect(
      decodeURIComponent(whatsappLink.getAttribute("href") ?? ""),
    ).toContain(consultingIntent.whatsappText);

    expect(
      screen.getByRole("link", { name: /Ver Currículo \/ CV/i }),
    ).toHaveAttribute("href", "/curriculo");

    const proEmailLink = screen.getByRole("link", {
      name: profile.professionalEmail,
    });
    expect(proEmailLink.getAttribute("href")).toContain(
      `mailto:${profile.professionalEmail}?subject=`,
    );
    expect(
      decodeURIComponent(proEmailLink.getAttribute("href") ?? ""),
    ).toContain(consultingIntent.emailSubject);
  });

  it("copies the verified email address to the clipboard on click", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: /Copiar e-mail/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(profile.email);
      expect(screen.getByText("E-mail copiado!")).toBeInTheDocument();
    });
  });

  it("falls back to document.execCommand('copy') when navigator.clipboard is unavailable or rejects", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: jest.fn().mockRejectedValue(new Error("Clipboard blocked")),
      },
    });
    const execCommand = jest.fn().mockReturnValue(true);
    const originalExecCommand = document.execCommand;
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      writable: true,
      value: execCommand,
    });

    try {
      render(<Contact />);
      fireEvent.click(screen.getByRole("button", { name: /Copiar e-mail/i }));

      await waitFor(() => {
        expect(execCommand).toHaveBeenCalledWith("copy");
        expect(screen.getByText("E-mail copiado!")).toBeInTheDocument();
      });
      expect(document.querySelectorAll("textarea")).toHaveLength(0);
    } finally {
      Object.defineProperty(document, "execCommand", {
        configurable: true,
        writable: true,
        value: originalExecCommand,
      });
    }
  });
});
