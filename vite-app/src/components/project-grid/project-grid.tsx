import type { Project } from "../../types/project";
import { ProjectCard } from "../project-card/project-card";

interface ProjectGridProps {
  projects: Project[];
  totalCount: number;
}

export function ProjectGrid({ projects, totalCount }: ProjectGridProps) {
  return (
    <>
      {/* Results Count */}
      <p className="text-sm text-slate-500 mb-4">
        Showing {projects.length} of {totalCount} projects
      </p>

      {/* Project Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl">
          <p className="text-slate-500">No projects found</p>
          <p className="text-sm text-slate-400 mt-1">
            Try adjusting your filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </>
  );
}
