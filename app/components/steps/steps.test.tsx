import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Steps from "./steps";

vi.mock("../ui/typography", () => ({
  Heading: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <h2 className={className}>{children}</h2>
  ),
  Text: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <p className={className}>{children}</p>
  ),
}));

describe("Steps", () => {
  it("renders the section heading", () => {
    render(<Steps />);
    expect(screen.getByText("La trasformazione digitale, passo dopo passo")).toBeInTheDocument();
  });

  it("renders the section description", () => {
    render(<Steps />);
    expect(screen.getByText(/Accompagniamo le aziende/)).toBeInTheDocument();
  });

  it("renders all step titles", () => {
    render(<Steps />);
    expect(screen.getByText("Analisi e Digital Design")).toBeInTheDocument();
    expect(screen.getAllByText("Architettura Digital Design")).toHaveLength(2);
  });

  it("renders step descriptions", () => {
    render(<Steps />);
    expect(screen.getByText(/Partiamo dalle tue esigenze/)).toBeInTheDocument();
    expect(screen.getByText(/Definiamo l'architettura tecnica/)).toBeInTheDocument();
  });

  it("renders step numbers", () => {
    render(<Steps />);
    expect(screen.getByText("Step 01 Image")).toBeInTheDocument();
    expect(screen.getByText("Step 02 Image")).toBeInTheDocument();
    expect(screen.getByText("Step 03 Image")).toBeInTheDocument();
  });
});
