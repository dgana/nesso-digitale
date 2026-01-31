import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useProjectFilter } from "./useProjectFilter";
import type { Project } from "../types/project";

const mockProjects: Project[] = [
  {
    id: "1",
    title: "Test Project Alpha",
    description: "A test project for filtering",
    category: "web-app",
    tags: ["React", "TypeScript"],
    status: "completed",
    year: 2024,
    client: "Client A",
  },
  {
    id: "2",
    title: "Mobile App Beta",
    description: "Another test project",
    category: "mobile-app",
    tags: ["React Native"],
    status: "in-progress",
    year: 2023,
    client: "Client B",
  },
  {
    id: "3",
    title: "E-Commerce Gamma",
    description: "E-commerce platform",
    category: "e-commerce",
    tags: ["Next.js", "Shopify"],
    status: "planned",
    year: 2025,
    client: "Client C",
  },
];

describe("useProjectFilter", () => {
  describe("initial state", () => {
    it("should return all projects initially", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));
      expect(result.current.filteredProjects).toHaveLength(3);
    });

    it("should have empty filters initially", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));
      expect(result.current.filters.search).toBe("");
      expect(result.current.filters.categories).toHaveLength(0);
      expect(result.current.filters.statuses).toHaveLength(0);
    });

    it("should have default sort by year descending", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));
      expect(result.current.sort.field).toBe("year");
      expect(result.current.sort.order).toBe("desc");
    });
  });

  describe("search filtering", () => {
    it("should filter projects by title", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("Alpha");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].title).toBe("Test Project Alpha");
    });

    it("should filter projects by description", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("E-commerce platform");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].id).toBe("3");
    });

    it("should filter projects by client name", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("Client B");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].client).toBe("Client B");
    });

    it("should filter projects by tags", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("Shopify");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].tags).toContain("Shopify");
    });

    it("should be case insensitive", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("ALPHA");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
    });

    it("should return empty array when no matches", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("nonexistent");
      });

      expect(result.current.filteredProjects).toHaveLength(0);
    });
  });

  describe("category filtering", () => {
    it("should filter by single category", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.toggleCategory("web-app");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].category).toBe("web-app");
    });

    it("should filter by multiple categories", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.toggleCategory("web-app");
        result.current.toggleCategory("mobile-app");
      });

      expect(result.current.filteredProjects).toHaveLength(2);
    });

    it("should toggle category off when clicked again", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.toggleCategory("web-app");
      });

      expect(result.current.filters.categories).toContain("web-app");

      act(() => {
        result.current.toggleCategory("web-app");
      });

      expect(result.current.filters.categories).not.toContain("web-app");
      expect(result.current.filteredProjects).toHaveLength(3);
    });
  });

  describe("status filtering", () => {
    it("should filter by single status", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.toggleStatus("completed");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].status).toBe("completed");
    });

    it("should filter by multiple statuses", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.toggleStatus("completed");
        result.current.toggleStatus("in-progress");
      });

      expect(result.current.filteredProjects).toHaveLength(2);
    });
  });

  describe("sorting", () => {
    it("should sort by year descending by default", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      expect(result.current.filteredProjects[0].year).toBe(2025);
      expect(result.current.filteredProjects[2].year).toBe(2023);
    });

    it("should toggle sort order when same field is selected", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSortField("year");
      });

      expect(result.current.sort.order).toBe("asc");
      expect(result.current.filteredProjects[0].year).toBe(2023);
    });

    it("should sort by title alphabetically", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSortField("title");
      });

      expect(result.current.filteredProjects[0].title).toBe("E-Commerce Gamma");
      expect(result.current.filteredProjects[2].title).toBe("Test Project Alpha");
    });

    it("should sort by client name", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSortField("client");
      });

      expect(result.current.filteredProjects[0].client).toBe("Client A");
    });
  });

  describe("combined filters", () => {
    it("should apply search and category filters together", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("test");
        result.current.toggleCategory("web-app");
      });

      expect(result.current.filteredProjects).toHaveLength(1);
      expect(result.current.filteredProjects[0].title).toBe("Test Project Alpha");
    });
  });

  describe("reset filters", () => {
    it("should reset all filters to initial state", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("test");
        result.current.toggleCategory("web-app");
        result.current.toggleStatus("completed");
        result.current.setSortField("title");
      });

      act(() => {
        result.current.resetFilters();
      });

      expect(result.current.filters.search).toBe("");
      expect(result.current.filters.categories).toHaveLength(0);
      expect(result.current.filters.statuses).toHaveLength(0);
      expect(result.current.sort.field).toBe("year");
      expect(result.current.sort.order).toBe("desc");
      expect(result.current.filteredProjects).toHaveLength(3);
    });
  });

  describe("activeFilterCount", () => {
    it("should be 0 initially", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));
      expect(result.current.activeFilterCount).toBe(0);
    });

    it("should count search as 1 filter", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("test");
      });

      expect(result.current.activeFilterCount).toBe(1);
    });

    it("should count categories as 1 filter regardless of count", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.toggleCategory("web-app");
        result.current.toggleCategory("mobile-app");
      });

      expect(result.current.activeFilterCount).toBe(1);
    });

    it("should count multiple filter types", () => {
      const { result } = renderHook(() => useProjectFilter(mockProjects));

      act(() => {
        result.current.setSearch("test");
        result.current.toggleCategory("web-app");
        result.current.toggleStatus("completed");
      });

      expect(result.current.activeFilterCount).toBe(3);
    });
  });
});
