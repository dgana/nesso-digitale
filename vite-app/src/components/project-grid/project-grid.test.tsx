import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectGrid } from "./project-grid";
import type { Project } from "../../types/project";

const mockProjects: Project[] = [
  {
    id: "1",
    title: "Project One",
    description: "First project",
    category: "web-app",
    tags: ["React"],
    status: "completed",
    year: 2024,
    client: "Client A",
  },
  {
    id: "2",
    title: "Project Two",
    description: "Second project",
    category: "mobile-app",
    tags: ["React Native"],
    status: "in-progress",
    year: 2023,
    client: "Client B",
  },
];

describe("ProjectGrid", () => {
  it("renders the results count", () => {
    render(<ProjectGrid projects={mockProjects} totalCount={5} />);
    expect(screen.getByText("Showing 2 of 5 projects")).toBeInTheDocument();
  });

  it("renders all project cards", () => {
    render(<ProjectGrid projects={mockProjects} totalCount={2} />);
    expect(screen.getByText("Project One")).toBeInTheDocument();
    expect(screen.getByText("Project Two")).toBeInTheDocument();
  });

  it("shows empty state when no projects", () => {
    render(<ProjectGrid projects={[]} totalCount={5} />);
    expect(screen.getByText("No projects found")).toBeInTheDocument();
    expect(screen.getByText("Try adjusting your filters")).toBeInTheDocument();
  });

  it("shows correct count when all projects shown", () => {
    render(<ProjectGrid projects={mockProjects} totalCount={2} />);
    expect(screen.getByText("Showing 2 of 2 projects")).toBeInTheDocument();
  });

  it("shows zero count in empty state", () => {
    render(<ProjectGrid projects={[]} totalCount={10} />);
    expect(screen.getByText("Showing 0 of 10 projects")).toBeInTheDocument();
  });
});
