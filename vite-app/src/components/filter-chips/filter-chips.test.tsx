import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FilterChips } from "./filter-chips";

const mockItems = [
  { value: "web-app", label: "Web App" },
  { value: "mobile-app", label: "Mobile App" },
  { value: "e-commerce", label: "E-Commerce" },
] as const;

describe("FilterChips", () => {
  it("renders all items as buttons", () => {
    render(
      <FilterChips items={mockItems} selected={[]} onToggle={() => {}} />
    );

    expect(screen.getByText("Web App")).toBeInTheDocument();
    expect(screen.getByText("Mobile App")).toBeInTheDocument();
    expect(screen.getByText("E-Commerce")).toBeInTheDocument();
  });

  it("calls onToggle with correct value when clicked", () => {
    const onToggle = vi.fn();
    render(
      <FilterChips items={mockItems} selected={[]} onToggle={onToggle} />
    );

    fireEvent.click(screen.getByText("Mobile App"));
    expect(onToggle).toHaveBeenCalledWith("mobile-app");
  });

  it("applies selected styles to selected items", () => {
    render(
      <FilterChips
        items={mockItems}
        selected={["web-app"]}
        onToggle={() => {}}
      />
    );

    const selectedButton = screen.getByText("Web App");
    const unselectedButton = screen.getByText("Mobile App");

    expect(selectedButton.className).toContain("bg-blue-500");
    expect(selectedButton.className).toContain("text-white");
    expect(unselectedButton.className).toContain("bg-slate-100");
  });

  it("handles multiple selected items", () => {
    render(
      <FilterChips
        items={mockItems}
        selected={["web-app", "e-commerce"]}
        onToggle={() => {}}
      />
    );

    expect(screen.getByText("Web App").className).toContain("bg-blue-500");
    expect(screen.getByText("E-Commerce").className).toContain("bg-blue-500");
    expect(screen.getByText("Mobile App").className).toContain("bg-slate-100");
  });

  it("renders empty when no items provided", () => {
    const { container } = render(
      <FilterChips items={[]} selected={[]} onToggle={() => {}} />
    );

    expect(container.querySelectorAll("button")).toHaveLength(0);
  });
});
