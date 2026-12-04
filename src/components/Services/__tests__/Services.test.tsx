import { render, screen } from "@testing-library/react";
import Services from "../index";
import { featured3DService, homeCoreServices } from "@/lib/services";

describe("Services", () => {
  it("renders the featured 3D banner, 6 core service cards, and internal service links", () => {
    render(<Services />);

    expect(
      screen.getByRole("heading", { level: 3, name: featured3DService.name }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Ver detalhes do serviço 3D/i }),
    ).toHaveAttribute("href", `/servicos/${featured3DService.slug}`);

    homeCoreServices.forEach((service) => {
      expect(
        screen.getByRole("link", { name: service.name }),
      ).toHaveAttribute("href", `/servicos/${service.slug}`);
    });

    expect(
      screen.getByRole("link", { name: /Explorar todos os serviços/i }),
    ).toHaveAttribute("href", "/servicos");
  });
});
