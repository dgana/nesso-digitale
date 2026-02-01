import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CTA from "./cta";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("../ui/typography", () => ({
  Heading: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <h2 className={className}>{children}</h2>
  ),
}));

describe("CTA", () => {
  it("renders the section heading", () => {
    render(<CTA />);
    expect(screen.getByText("Interessato a collaborare con noi?")).toBeInTheDocument();
  });

  it("renders the subtitle", () => {
    render(<CTA />);
    expect(screen.getByText("Hai un progetto in mente? Parliamone.")).toBeInTheDocument();
  });

  it("renders the CTA button", () => {
    render(<CTA />);
    expect(screen.getByText("Prenota una Call Gratuita")).toBeInTheDocument();
  });

  it("has correct email link", () => {
    render(<CTA />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "mailto:info@nessodigitale.com");
  });

  it("has the correct section id", () => {
    render(<CTA />);
    const section = document.getElementById("contatti");
    expect(section).toBeInTheDocument();
  });
});
