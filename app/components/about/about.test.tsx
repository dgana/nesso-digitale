import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import About from "./about";

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: { src: string; alt: string }) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

describe("About", () => {
  it("renders the section heading", () => {
    render(<About />);
    expect(screen.getByText("Nesso Digitale")).toBeInTheDocument();
  });

  it("renders all feature titles", () => {
    render(<About />);
    expect(screen.getByText("Due servizi, un solo partner")).toBeInTheDocument();
    expect(screen.getByText("Qualità da software house, flessibilità globale")).toBeInTheDocument();
    expect(screen.getByText("Focus totale sul tuo business")).toBeInTheDocument();
  });

  it("renders feature descriptions", () => {
    render(<About />);
    expect(screen.getByText(/Sviluppiamo software su misura/)).toBeInTheDocument();
    expect(screen.getByText(/Un approccio ibrido/)).toBeInTheDocument();
    expect(screen.getByText(/Un referente locale/)).toBeInTheDocument();
  });

  it("renders the team image", () => {
    render(<About />);
    const teamImage = screen.getByRole("img", { name: "Team Nesso Digitale" });
    expect(teamImage).toBeInTheDocument();
  });

  it("has the correct section id", () => {
    render(<About />);
    const section = document.getElementById("chi-siamo");
    expect(section).toBeInTheDocument();
  });

  it("highlights the first feature in primary color", () => {
    render(<About />);
    const highlightedTitle = screen.getByText("Due servizi, un solo partner");
    expect(highlightedTitle).toHaveClass("text-primary");
  });
});
