"use client";

import { useState } from "react";
import type { ProjectDiscipline, ProjectOverview } from "@/data/project-index";
import { ProjectTile } from "@/components/projects/project-tile";
import { cn } from "@/lib/utils";

type Props = { projects: ProjectOverview[]; disciplines: readonly ProjectDiscipline[] };

export function ProjectGallery({ projects, disciplines }: Props) {
  const [filter, setFilter] = useState<ProjectDiscipline | "All">("All");
  const visible = filter === "All" ? projects : projects.filter(project => project.disciplines.includes(filter));

  return <>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div role="group" aria-label="Filter projects by discipline" className="flex flex-wrap gap-1">
        {(["All", ...disciplines] as const).map(discipline => <button
          key={discipline}
          type="button"
          aria-pressed={filter === discipline}
          aria-controls="project-results"
          onClick={() => setFilter(discipline)}
          className={cn("min-h-11 rounded px-3 text-sm font-medium transition-colors", filter === discipline ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
        >{discipline}</button>)}
      </div>
      <p role="status" aria-live="polite" aria-atomic="true" className="text-xs text-muted-foreground">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
    </div>
    <div id="project-results" className="project-grid grid auto-rows-fr gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((project, index) => <article key={project.id} id={project.id} className="project-overview min-w-0">
        <ProjectTile href={project.href} title={project.title} summary={project.summary} outcome={project.outcome} image={project.image} imageAlt={project.imageAlt} metadata={project.disciplines.join(" / ")} technologies={project.technologies} priority={filter === "All" && index < 3} />
      </article>)}
    </div>
  </>;
}
