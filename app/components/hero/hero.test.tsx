import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./hero";

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: { src: string; alt: string }) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("Hero", () => {
  it("renders the main heading", () => {
    render(<Hero />);
    expect(screen.getByText("NESSO DIGITALE")).toBeInTheDocument();
  });

  it("renders the LAB subtitle", () => {
    render(<Hero />);
    expect(screen.getByText("LAB")).toBeInTheDocument();
  });

  it("renders the CTA button", () => {
    render(<Hero />);
    expect(screen.getByText("Prenota una Consulenza")).toBeInTheDocument();
  });

  it("renders the brands section", () => {
    render(<Hero />);
    expect(screen.getByText("Brands that work with us")).toBeInTheDocument();
  });

  it("renders brand logos", () => {
    render(<Hero />);
    expect(screen.getByText("Niscala.io")).toBeInTheDocument();
    expect(screen.getByText("SAMTIV")).toBeInTheDocument();
  });

  it("renders the hero image", () => {
    render(<Hero />);
    const heroImage = screen.getByRole("img", { name: "3D metallic sphere representing digital innovation" });
    expect(heroImage).toBeInTheDocument();
  });
});
