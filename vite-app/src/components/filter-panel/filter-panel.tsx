import type { FilterState, SortState, ProjectCategory, ProjectStatus, SortField } from "../../types/project";
import { categories, statuses } from "../../data/projects";
import { SearchInput } from "../search-input/search-input";
import { FilterChips } from "../filter-chips/filter-chips";
import { SortSelect } from "../sort-select/sort-select";

interface FilterPanelProps {
  filters: FilterState;
  sort: SortState;
  activeFilterCount: number;
  onSearchChange: (value: string) => void;
  onToggleCategory: (category: ProjectCategory) => void;
  onToggleStatus: (status: ProjectStatus) => void;
  onSortFieldChange: (field: SortField) => void;
  onReset: () => void;
}

export function FilterPanel({
  filters,
  sort,
  activeFilterCount,
  onSearchChange,
  onToggleCategory,
  onToggleStatus,
  onSortFieldChange,
  onReset,
}: FilterPanelProps) {
  return (
    <div className="bg-white rounded-xl p-5 mb-6 shadow-sm">
      <SearchInput value={filters.search} onChange={onSearchChange} />

      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs text-slate-500 font-medium mr-2">Filters:</span>

        <FilterChips
          items={categories}
          selected={filters.categories}
          onToggle={onToggleCategory}
        />

        <span className="text-slate-300 mx-1">|</span>

        <FilterChips
          items={statuses}
          selected={filters.statuses}
          onToggle={onToggleStatus}
        />

        {activeFilterCount > 0 && (
          <button
            onClick={onReset}
            className="px-3 py-1.5 text-xs rounded-md font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            Reset ({activeFilterCount})
          </button>
        )}
      </div>

      <SortSelect
        field={sort.field}
        order={sort.order}
        onFieldChange={onSortFieldChange}
      />
    </div>
  );
}
