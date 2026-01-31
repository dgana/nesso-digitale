import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FilterPanel } from "./filter-panel";
import type { FilterState, SortState } from "../../types/project";

const mockFilters: FilterState = {
  search: "",
  categories: [],
  statuses: [],
  yearRange: [2020, 2025],
};

const mockSort: SortState = {
  field: "year",
  order: "desc",
};

const defaultProps = {
  filters: mockFilters,
  sort: mockSort,
  activeFilterCount: 0,
  onSearchChange: vi.fn(),
  onToggleCategory: vi.fn(),
  onToggleStatus: vi.fn(),
  onSortFieldChange: vi.fn(),
  onReset: vi.fn(),
};

describe("FilterPanel", () => {
  it("renders search input", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByPlaceholderText("Search projects...")).toBeInTheDocument();
  });

  it("renders filters label", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByText("Filters:")).toBeInTheDocument();
  });

  it("renders category filter chips", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByText("Web App")).toBeInTheDocument();
    expect(screen.getByText("Mobile App")).toBeInTheDocument();
  });

  it("renders status filter chips", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
  });

  it("renders sort select", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByText("Sort by:")).toBeInTheDocument();
  });

  it("does not show reset button when no active filters", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.queryByText(/Reset/)).not.toBeInTheDocument();
  });

  it("shows reset button when there are active filters", () => {
    render(<FilterPanel {...defaultProps} activeFilterCount={2} />);
    expect(screen.getByText("Reset (2)")).toBeInTheDocument();
  });

  it("calls onReset when reset button clicked", () => {
    const onReset = vi.fn();
    render(<FilterPanel {...defaultProps} activeFilterCount={1} onReset={onReset} />);

    fireEvent.click(screen.getByText("Reset (1)"));
    expect(onReset).toHaveBeenCalled();
  });

  it("calls onSearchChange when typing in search", () => {
    const onSearchChange = vi.fn();
    render(<FilterPanel {...defaultProps} onSearchChange={onSearchChange} />);

    const input = screen.getByPlaceholderText("Search projects...");
    fireEvent.change(input, { target: { value: "test" } });

    expect(onSearchChange).toHaveBeenCalledWith("test");
  });

  it("calls onToggleCategory when category chip clicked", () => {
    const onToggleCategory = vi.fn();
    render(<FilterPanel {...defaultProps} onToggleCategory={onToggleCategory} />);

    fireEvent.click(screen.getByText("Web App"));
    expect(onToggleCategory).toHaveBeenCalledWith("web-app");
  });

  it("calls onToggleStatus when status chip clicked", () => {
    const onToggleStatus = vi.fn();
    render(<FilterPanel {...defaultProps} onToggleStatus={onToggleStatus} />);

    fireEvent.click(screen.getByText("Completed"));
    expect(onToggleStatus).toHaveBeenCalledWith("completed");
  });
});
