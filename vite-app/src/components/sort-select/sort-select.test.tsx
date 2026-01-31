import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SortSelect } from "./sort-select";

describe("SortSelect", () => {
  it("renders sort by label", () => {
    render(<SortSelect field="year" order="desc" onFieldChange={() => {}} />);
    expect(screen.getByText("Sort by:")).toBeInTheDocument();
  });

  it("displays the selected field", () => {
    render(<SortSelect field="title" order="desc" onFieldChange={() => {}} />);
    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("title");
  });

  it("calls onFieldChange when selection changes", () => {
    const onFieldChange = vi.fn();
    render(<SortSelect field="year" order="desc" onFieldChange={onFieldChange} />);

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "client" } });

    expect(onFieldChange).toHaveBeenCalledWith("client");
  });

  it("displays ascending indicator when order is asc", () => {
    render(<SortSelect field="year" order="asc" onFieldChange={() => {}} />);
    expect(screen.getByText("(↑ ascending)")).toBeInTheDocument();
  });

  it("displays descending indicator when order is desc", () => {
    render(<SortSelect field="year" order="desc" onFieldChange={() => {}} />);
    expect(screen.getByText("(↓ descending)")).toBeInTheDocument();
  });

  it("renders all sort options", () => {
    render(<SortSelect field="year" order="desc" onFieldChange={() => {}} />);
    expect(screen.getByText("Year")).toBeInTheDocument();
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Client")).toBeInTheDocument();
  });
});
