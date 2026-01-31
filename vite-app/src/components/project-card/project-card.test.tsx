import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "./project-card";
import type { Project } from "../../types/project";

const mockProject: Project = {
  id: "1",
  title: "Test Project",
  description: "A test project description",
  category: "web-app",
  tags: ["React", "TypeScript"],
  status: "completed",
  year: 2024,
  client: "Test Client",
};

describe("ProjectCard", () => {
  it("renders project title", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
  });

  it("renders project description", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("A test project description")).toBeInTheDocument();
  });

  it("renders project category label", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Web App")).toBeInTheDocument();
  });

  it("renders project status label", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  it("renders all project tags", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("renders client name", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("Test Client")).toBeInTheDocument();
  });

  it("renders project year", () => {
    render(<ProjectCard project={mockProject} />);
    expect(screen.getByText("2024")).toBeInTheDocument();
  });

  it("applies correct status color for completed", () => {
    render(<ProjectCard project={mockProject} />);
    const statusBadge = screen.getByText("Completed");
    expect(statusBadge.className).toContain("bg-green-100");
  });

  it("applies correct status color for in-progress", () => {
    const inProgressProject = { ...mockProject, status: "in-progress" as const };
    render(<ProjectCard project={inProgressProject} />);
    const statusBadge = screen.getByText("In Progress");
    expect(statusBadge.className).toContain("bg-yellow-100");
  });

  it("applies correct status color for planned", () => {
    const plannedProject = { ...mockProject, status: "planned" as const };
    render(<ProjectCard project={plannedProject} />);
    const statusBadge = screen.getByText("Planned");
    expect(statusBadge.className).toContain("bg-blue-100");
  });
});
