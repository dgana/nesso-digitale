interface FilterChipsProps<T extends string> {
  items: readonly { value: T; label: string }[];
  selected: T[];
  onToggle: (value: T) => void;
}

export function FilterChips<T extends string>({
  items,
  selected,
  onToggle,
}: FilterChipsProps<T>) {
  return (
    <>
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() => onToggle(item.value)}
          className={`px-3 py-1.5 text-xs rounded-md font-medium transition-colors ${
            selected.includes(item.value)
              ? "bg-blue-500 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          {item.label}
        </button>
      ))}
    </>
  );
}
