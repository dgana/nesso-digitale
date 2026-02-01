import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "./navbar";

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

describe("Navbar", () => {
  it("renders the logo text", () => {
    render(<Navbar />);
    expect(screen.getByText("nesso")).toBeInTheDocument();
    expect(screen.getByText("digitale")).toBeInTheDocument();
  });

  it("renders all navigation items", () => {
    render(<Navbar />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Servizi")).toBeInTheDocument();
    expect(screen.getByText("Settori")).toBeInTheDocument();
    expect(screen.getByText("Metodo dilavaro")).toBeInTheDocument();
    expect(screen.getByText("Chi siamo")).toBeInTheDocument();
  });

  it("renders the contact button", () => {
    render(<Navbar />);
    expect(screen.getByText("Contatti")).toBeInTheDocument();
  });

  it("toggles mobile menu when hamburger button is clicked", () => {
    render(<Navbar />);
    const menuButton = screen.getByLabelText("Open menu");
    
    fireEvent.click(menuButton);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    
    const closeButton = screen.getByLabelText("Close menu");
    fireEvent.click(closeButton);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("has correct aria attributes for accessibility", () => {
    render(<Navbar />);
    expect(screen.getByRole("navigation")).toHaveAttribute("aria-label", "Main navigation");
  });
});
