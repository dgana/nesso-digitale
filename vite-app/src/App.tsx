import { projects } from "./data/projects";
import { useProjectFilter } from "./hooks/useProjectFilter";
import { Header, FilterPanel, ProjectGrid } from "./components";
import "./index.css";

function App() {
  const {
    filters,
    sort,
    filteredProjects,
    activeFilterCount,
    setSearch,
    toggleCategory,
    toggleStatus,
    setSortField,
    resetFilters,
  } = useProjectFilter(projects);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-8">
        <FilterPanel
          filters={filters}
          sort={sort}
          activeFilterCount={activeFilterCount}
          onSearchChange={setSearch}
          onToggleCategory={toggleCategory}
          onToggleStatus={toggleStatus}
          onSortFieldChange={setSortField}
          onReset={resetFilters}
        />

        <ProjectGrid
          projects={filteredProjects}
          totalCount={projects.length}
        />
      </main>
    </div>
  );
}

export default App;
