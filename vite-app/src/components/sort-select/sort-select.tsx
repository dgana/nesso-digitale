import type { SortField, SortOrder } from "../../types/project";

interface SortSelectProps {
  field: SortField;
  order: SortOrder;
  onFieldChange: (field: SortField) => void;
}

export function SortSelect({ field, order, onFieldChange }: SortSelectProps) {
  return (
    <div className="mt-4 flex items-center gap-2">
      <span className="text-xs text-slate-500">Sort by:</span>
      <select
        value={field}
        onChange={(e) => onFieldChange(e.target.value as SortField)}
        className="px-3 py-1.5 text-xs rounded-md border border-slate-200 bg-white cursor-pointer"
      >
        <option value="year">Year</option>
        <option value="title">Title</option>
        <option value="client">Client</option>
      </select>
      <span className="text-xs text-slate-400">
        ({order === "asc" ? "↑ ascending" : "↓ descending"})
      </span>
    </div>
  );
}
