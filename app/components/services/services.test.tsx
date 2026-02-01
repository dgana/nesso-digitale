import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Services from "./services";

describe("Services", () => {
  it("renders the section heading", () => {
    render(<Services />);
    expect(screen.getByText("I nostri servizi")).toBeInTheDocument();
  });

  it("renders the section description", () => {
    render(<Services />);
    expect(screen.getByText(/Questi servizi sono progettati/)).toBeInTheDocument();
  });

  it("renders all service titles", () => {
    render(<Services />);
    expect(screen.getByText("Progetti su misura")).toBeInTheDocument();
    expect(screen.getByText("Team on-demand")).toBeInTheDocument();
  });

  it("renders service descriptions", () => {
    render(<Services />);
    expect(screen.getByText(/Progettiamo e sviluppiamo applicazioni/)).toBeInTheDocument();
    expect(screen.getByText(/Rafforza il tuo team/)).toBeInTheDocument();
  });

  it("has the correct section id", () => {
    render(<Services />);
    const section = document.getElementById("servizi");
    expect(section).toBeInTheDocument();
  });

  it("renders the arrow icon for highlighted service", () => {
    render(<Services />);
    const svgElements = document.querySelectorAll("svg");
    expect(svgElements.length).toBeGreaterThan(0);
  });
});
