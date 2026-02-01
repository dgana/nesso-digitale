import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Process from "./process";

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: { src: string; alt: string }) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

describe("Process", () => {
  it("renders the section heading", () => {
    render(<Process />);
    expect(screen.getByText("La trasformazione digitale in azione")).toBeInTheDocument();
  });

  it("renders the section description", () => {
    render(<Process />);
    expect(screen.getByText(/Dai processi manuali a quelli automatizzati/)).toBeInTheDocument();
  });

  it("renders left feature titles", () => {
    render(<Process />);
    expect(screen.getByText("Integrazione sito web e CRM")).toBeInTheDocument();
    expect(screen.getByText("Automazione dei report di vendita mensili")).toBeInTheDocument();
  });

  it("renders right feature title", () => {
    render(<Process />);
    expect(screen.getByText("Gestionale leggero su misura")).toBeInTheDocument();
  });

  it("renders feature descriptions", () => {
    render(<Process />);
    expect(screen.getByText(/Sincronizzazione automatica dei lead/)).toBeInTheDocument();
    expect(screen.getByText(/Tempo di reporting ridotto/)).toBeInTheDocument();
    expect(screen.getByText(/Processi centralizzati/)).toBeInTheDocument();
  });

  it("renders the team image", () => {
    render(<Process />);
    const teamImage = screen.getByRole("img", { name: "Team collaboration" });
    expect(teamImage).toBeInTheDocument();
  });

  it("has the correct section id", () => {
    render(<Process />);
    const section = document.getElementById("metodo");
    expect(section).toBeInTheDocument();
  });
});
