import { act, fireEvent, render, screen } from "@testing-library/react";
import { FloatingCTA } from "../index";

let mockPathname = "/";

jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

describe("FloatingCTA", () => {
  beforeEach(() => {
    mockPathname = "/";
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      writable: true,
      value: 0,
    });
  });

  it("stays hidden above the fold and reveals a /curriculo pill after scrolling past Hero", () => {
    render(<FloatingCTA />);
    expect(screen.queryByRole("link", { name: /Currículo/i })).toBeNull();

    act(() => {
      window.scrollY = 600;
      fireEvent.scroll(window);
    });

    const link = screen.getByRole("link", { name: /Abrir Currículo \/ CV/i });
    expect(link).toHaveAttribute("href", "/curriculo");
    expect(link).toHaveClass("floating-cta", "no-print");
  });

  it("hides completely on /curriculo even when scrolled", () => {
    mockPathname = "/curriculo/";
    window.scrollY = 900;
    render(<FloatingCTA />);
    expect(screen.queryByRole("link", { name: /Currículo/i })).toBeNull();
  });
});
