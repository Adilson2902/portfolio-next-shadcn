import { render, screen } from "@testing-library/react";
import { Resume } from "../index";
import { projects, profile } from "@/lib/portfolio";
import { toCanonicalUrl } from "@/lib/seo";

describe("Printable résumé", () => {
  it("uses live project URLs, case-study URLs for paused projects, and verified social profiles", () => {
    const { container } = render(<Resume />);
    expect(container.firstChild).toHaveClass("print-resume");
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    expect(container.querySelector(".resume-name")).toHaveTextContent(
      profile.name,
    );

    projects.forEach((p) => {
      const expectedHref =
        p.status === "live" ? p.url : toCanonicalUrl(`/projetos/${p.slug}`);
      expect(screen.getByRole("link", { name: expectedHref })).toHaveAttribute(
        "href",
        expectedHref,
      );
    });

    expect(screen.getByRole("link", { name: /linkedin/ })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    expect(screen.getByRole("link", { name: /github/ })).toHaveAttribute(
      "href",
      profile.github,
    );
  });

  it("does not publish unverified commercial metrics or conflicting job dates", () => {
    const { container } = render(<Resume />);
    expect(container).not.toHaveTextContent(
      /200%|500\+|35%|60%|2021 - Atual|2019 - 2021/,
    );
  });
});
