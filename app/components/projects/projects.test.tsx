import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Projects from "./projects";

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: { src: string; alt: string }) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

describe("Projects", () => {
  it("renders the section heading", () => {
    render(<Projects />);
    expect(screen.getByText("Progetti digitali di cui siamo orgogliosi")).toBeInTheDocument();
  });

  it("renders the first project by default", () => {
    render(<Projects />);
    expect(screen.getByText("AC Milan App")).toBeInTheDocument();
  });

  it("renders project description", () => {
    render(<Projects />);
    expect(screen.getByText(/An official mobile experience/)).toBeInTheDocument();
  });

  it("renders navigation buttons", () => {
    render(<Projects />);
    expect(screen.getByLabelText("Previous project")).toBeInTheDocument();
    expect(screen.getByLabelText("Next project")).toBeInTheDocument();
  });

  it("navigates to next project when next button is clicked", () => {
    render(<Projects />);
    const nextButton = screen.getByLabelText("Next project");
    
    fireEvent.click(nextButton);
    expect(screen.getByText("E-Commerce Platform")).toBeInTheDocument();
  });

  it("navigates to previous project when prev button is clicked", () => {
    render(<Projects />);
    const nextButton = screen.getByLabelText("Next project");
    const prevButton = screen.getByLabelText("Previous project");
    
    fireEvent.click(nextButton);
    fireEvent.click(prevButton);
    expect(screen.getByText("AC Milan App")).toBeInTheDocument();
  });

  it("has the correct section id", () => {
    render(<Projects />);
    const section = document.getElementById("progetti");
    expect(section).toBeInTheDocument();
  });

  it("renders project label", () => {
    render(<Projects />);
    expect(screen.getByText("Official App Milan")).toBeInTheDocument();
  });
});
