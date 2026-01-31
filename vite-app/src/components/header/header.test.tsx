import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "./header";

describe("Header", () => {
  it("renders the title", () => {
    render(<Header />);
    expect(screen.getByText("Project Portfolio")).toBeInTheDocument();
  });

  it("renders the subtitle", () => {
    render(<Header />);
    expect(
      screen.getByText("Explore our digital projects with advanced filters")
    ).toBeInTheDocument();
  });

  it("renders as a header element", () => {
    render(<Header />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("renders h1 heading", () => {
    render(<Header />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Project Portfolio" })
    ).toBeInTheDocument();
  });
});
