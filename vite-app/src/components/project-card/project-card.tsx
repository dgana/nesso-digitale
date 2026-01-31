import type { Project } from "../../types/project";
import { categories, statuses } from "../../data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <span className="text-[11px] text-slate-500 uppercase tracking-wide">
          {categories.find((c) => c.value === project.category)?.label}
        </span>
        <span
          className={`text-[11px] px-2 py-1 rounded font-medium ${
            project.status === "completed"
              ? "bg-green-100 text-green-700"
              : project.status === "in-progress"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {statuses.find((s) => s.value === project.status)?.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-slate-800 mb-2">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-500 mb-3 leading-relaxed">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] px-2 py-1 bg-slate-100 rounded text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-between pt-3 border-t border-slate-100 text-xs text-slate-400">
        <span>{project.client}</span>
        <span>{project.year}</span>
      </div>
    </div>
  );
}
