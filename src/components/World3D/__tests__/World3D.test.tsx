import { fireEvent, render, screen } from "@testing-library/react";
import { World3DProvider } from "../World3DContext";
import { SpatialHUD3D } from "../SpatialHUD3D";
import { resetWebGLCapabilitiesCache } from "../webglCapabilities";

describe("World3D & SpatialHUD3D", () => {
  afterEach(() => {
    resetWebGLCapabilitiesCache();
  });

  it("renders the spatial HUD chapter indicator and Estúdio 3D anchor", () => {
    resetWebGLCapabilitiesCache();
    render(
      <World3DProvider>
        <SpatialHUD3D />
      </World3DProvider>,
    );

    expect(screen.getByText(/3D · HERO/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Estúdio 3D/i })).toHaveAttribute(
      "href",
      "/#studio-3d",
    );
  });

  it("cycles atmosphere presets and toggles 3D mode when WebGL is supported", () => {
    const spy = jest
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue({} as unknown as RenderingContext);
    resetWebGLCapabilitiesCache();

    render(
      <World3DProvider>
        <SpatialHUD3D />
      </World3DProvider>,
    );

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
});
