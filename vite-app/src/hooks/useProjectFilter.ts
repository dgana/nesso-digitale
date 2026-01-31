import { useState, useMemo, useCallback } from "react";
import type {
  Project,
  FilterState,
  SortState,
  ProjectCategory,
  ProjectStatus,
  SortField,
  SortOrder,
} from "../types/project";

const initialFilterState: FilterState = {
  search: "",
  categories: [],
  statuses: [],
  yearRange: [2020, 2025],
};

const initialSortState: SortState = {
  field: "year",
  order: "desc",
};

export function useProjectFilter(projects: Project[]) {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [sort, setSort] = useState<SortState>(initialSortState);

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const toggleCategory = useCallback((category: ProjectCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  }, []);

  const toggleStatus = useCallback((status: ProjectStatus) => {
    setFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  }, []);

  const setYearRange = useCallback((yearRange: [number, number]) => {
    setFilters((prev) => ({ ...prev, yearRange }));
  }, []);

  const setSortField = useCallback((field: SortField) => {
    setSort((prev) => ({
      field,
      order: prev.field === field && prev.order === "asc" ? "desc" : "asc",
    }));
  }, []);

  const setSortOrder = useCallback((order: SortOrder) => {
    setSort((prev) => ({ ...prev, order }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilterState);
    setSort(initialSortState);
  }, []);

  const filteredAndSortedProjects = useMemo(() => {
    let result = [...projects];

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (project) =>
          project.title.toLowerCase().includes(searchLower) ||
          project.description.toLowerCase().includes(searchLower) ||
          project.client.toLowerCase().includes(searchLower) ||
          project.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      result = result.filter((project) =>
        filters.categories.includes(project.category)
      );
    }

    // Apply status filter
    if (filters.statuses.length > 0) {
      result = result.filter((project) =>
        filters.statuses.includes(project.status)
      );
    }

    // Apply year range filter
    result = result.filter(
      (project) =>
        project.year >= filters.yearRange[0] &&
        project.year <= filters.yearRange[1]
    );

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;
      switch (sort.field) {
        case "title":
          comparison = a.title.localeCompare(b.title);
          break;
        case "year":
          comparison = a.year - b.year;
          break;
        case "client":
          comparison = a.client.localeCompare(b.client);
          break;
      }
      return sort.order === "asc" ? comparison : -comparison;
    });

    return result;
  }, [projects, filters, sort]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.categories.length > 0) count++;
    if (filters.statuses.length > 0) count++;
    if (
      filters.yearRange[0] !== initialFilterState.yearRange[0] ||
      filters.yearRange[1] !== initialFilterState.yearRange[1]
    )
      count++;
    return count;
  }, [filters]);

  return {
    filters,
    sort,
    filteredProjects: filteredAndSortedProjects,
    activeFilterCount,
    setSearch,
    toggleCategory,
    toggleStatus,
    setYearRange,
    setSortField,
    setSortOrder,
    resetFilters,
  };
}
