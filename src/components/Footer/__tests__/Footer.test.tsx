import { render, screen } from "@testing-library/react";
import Footer from "../index";
import { profile } from "@/lib/portfolio";

describe("Footer", () => {
  it("provides cross-route home anchor, /curriculo link, and verified public profiles", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector("footer")).toHaveClass("no-print");
    expect(
      screen.getByRole("link", { name: /Voltar ao início/ }),
    ).toHaveAttribute("href", "/#home");
    expect(
      screen.getByRole("link", { name: /Currículo \/ CV/i }),
    ).toHaveAttribute("href", "/curriculo");
    expect(screen.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    expect(screen.getByRole("link", { name: /^GitHub/ })).toHaveAttribute(
      "href",
      profile.github,
    );
    expect(screen.getByText(/©/)).toHaveTextContent(
      String(new Date().getFullYear()),
    );
  });
});
