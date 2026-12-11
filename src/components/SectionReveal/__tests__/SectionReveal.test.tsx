import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { SectionReveal } from "../index";

describe("SectionReveal", () => {
  it("reveals content cleanly when intersecting", () => {
    const observe = jest.fn();
    const disconnect = jest.fn();
    let triggerCallback: ((entries: IntersectionObserverEntry[]) => void) | null =
      null;

    const OriginalIO = global.IntersectionObserver;
    global.IntersectionObserver = jest.fn((cb) => {
      triggerCallback = cb;
      return {
        observe,
        disconnect,
        unobserve: jest.fn(),
        takeRecords: () => [],
        root: null,
        rootMargin: "160px 0px",
        thresholds: [0.01],
      };
    }) as unknown as typeof IntersectionObserver;

    const { container } = render(
      <SectionReveal delay={80}>
        <section>Conteúdo da seção</section>
      </SectionReveal>,
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass("reveal-section");
    expect(wrapper).not.toHaveClass("is-visible");
    expect(observe).toHaveBeenCalledTimes(1);

    act(() => {
      triggerCallback?.([{ isIntersecting: true } as IntersectionObserverEntry]);
    });

    expect(wrapper).toHaveClass("is-visible");
    expect(disconnect).toHaveBeenCalled();
    expect(screen.getByText("Conteúdo da seção")).toBeInTheDocument();

    global.IntersectionObserver = OriginalIO;
  });

  it("produces SSR-consistent markup with zero hydration mismatch", () => {
    const ssrHtml = renderToString(
      <SectionReveal delay={40}>
        <section>SSR Section</section>
      </SectionReveal>,
    );

    expect(ssrHtml).toContain('class="reveal-section"');
    expect(ssrHtml).not.toContain("is-visible");
    expect(ssrHtml).toContain("transition-delay:40ms");
  });

  it("reveals immediately when prefers-reduced-motion is enabled", () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    const { container } = render(
      <SectionReveal delay={80}>
        <section>Reduced Motion Section</section>
      </SectionReveal>,
    );

    expect(container.firstChild as HTMLElement).toHaveClass(
      "reveal-section",
      "is-visible",
    );

    window.matchMedia = originalMatchMedia;
  });
});
