import { act, fireEvent, render, screen } from "@testing-library/react";
import { World3DProvider, resolveRouteChapter } from "../World3DContext";
import { SpatialHUD3D } from "../SpatialHUD3D";
import {
  getWebGLCapabilities,
  resetWebGLCapabilitiesCache,
} from "../webglCapabilities";
import { WebGLErrorBoundary } from "../WebGLErrorBoundary";

describe("World3D & SpatialHUD3D", () => {
  afterEach(() => {
    resetWebGLCapabilitiesCache();
  });

  it("renders the spatial HUD chapter indicator, toggle, and Estúdio 3D anchor", () => {
    resetWebGLCapabilitiesCache();
    render(
      <World3DProvider>
        <SpatialHUD3D />
      </World3DProvider>,
    );

    expect(screen.getByText(/3D · INÍCIO/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Estúdio 3D/i })).toHaveAttribute(
      "href",
      "/#studio-3d",
    );
    expect(
      screen.getByRole("complementary", { name: /Controles do universo 3D/i }),
    ).toHaveClass("spatial-hud", "no-print");
  });

  it("maps route chapters including /curriculo cleanly", () => {
    expect(resolveRouteChapter("/")).toBe("INÍCIO");
    expect(resolveRouteChapter("/curriculo")).toBe("CURRÍCULO");
    expect(resolveRouteChapter("/curriculo/")).toBe("CURRÍCULO");
    expect(resolveRouteChapter("/projetos/toolspace")).toBe("ESTUDO DE CASO");
    expect(resolveRouteChapter("/servicos")).toBe("SERVIÇOS");
    expect(resolveRouteChapter("/blog")).toBe("ARTIGOS");
  });

  it("cycles atmosphere presets, toggles 3D mode, and releases probe WebGL context", () => {
    const loseContext = jest.fn();
    const getExtension = jest.fn(() => ({ loseContext }));
    const spy = jest
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue({ getExtension } as unknown as RenderingContext);
    resetWebGLCapabilitiesCache();

    render(
      <World3DProvider>
        <SpatialHUD3D />
      </World3DProvider>,
    );

    expect(getExtension).toHaveBeenCalledWith("WEBGL_lose_context");
    expect(loseContext).toHaveBeenCalledTimes(1);

    const presetBtn = screen.getByRole("button", {
      name: /Alternar atmosfera 3D/i,
    });
    expect(presetBtn).toHaveTextContent("Orbital");
    fireEvent.click(presetBtn);
    expect(presetBtn).toHaveTextContent("Cyber");
    fireEvent.click(presetBtn);
    expect(presetBtn).toHaveTextContent("Zen");

    const toggleBtn = screen.getByRole("button", { name: /Pausar 3D/i });
    expect(toggleBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(toggleBtn);
    expect(
      screen.getByRole("button", { name: /Ativar 3D/i }),
    ).toHaveAttribute("aria-pressed", "false");

    spy.mockRestore();
  });

  it("defaults HUD collapsed on mobile viewports and toggles open on click", () => {
    const originalMatchMedia = window.matchMedia;
    let isCompact = true;
    const listeners = new Set<() => void>();

    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes("max-width: 768px") ? isCompact : false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn((_: string, cb: () => void) => {
        listeners.add(cb);
      }),
      removeEventListener: jest.fn((_: string, cb: () => void) => {
        listeners.delete(cb);
      }),
      dispatchEvent: jest.fn(),
    }));

    resetWebGLCapabilitiesCache();
    render(
      <World3DProvider>
        <SpatialHUD3D />
      </World3DProvider>,
    );

    const hud = screen.getByRole("complementary", {
      name: /Controles do universo 3D/i,
    });
    const toggleBtn = screen.getByRole("button", { name: /Controles 3D/i });
    expect(hud).toHaveClass("is-collapsed");
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleBtn);
    expect(hud).not.toHaveClass("is-collapsed");
    expect(toggleBtn).toHaveAttribute("aria-expanded", "true");

    // Verify reactive matchMedia update refreshes capabilities cache
    expect(getWebGLCapabilities().compact).toBe(true);
    act(() => {
      isCompact = false;
      listeners.forEach((cb) => cb());
    });
    expect(getWebGLCapabilities().compact).toBe(false);

    window.matchMedia = originalMatchMedia;
  });

  it("renders fallback cleanly when WebGLErrorBoundary catches a WebGL crash", () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    function CrashingScene(): never {
      throw new Error("Simulated WebGL error");
    }

    render(
      <WebGLErrorBoundary fallback={<div>Fallback 3D seguro</div>}>
        <CrashingScene />
      </WebGLErrorBoundary>,
    );

    expect(screen.getByText("Fallback 3D seguro")).toBeInTheDocument();
    consoleErrorSpy.mockRestore();
  });
});
