import Link from "next/link";
import { projectDisciplines, projectIndex } from "@/data/project-index";
import { ProjectGallery } from "@/components/projects/project-gallery";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="pb-16 pt-7">
      <div className="section-shell">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="projects-heading" className="text-2xl font-semibold">Selected work</h2>
          <Link href="/electrical" className="text-sm text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Electrical portfolio</Link>
        </div>
        <ProjectGallery projects={projectIndex} disciplines={projectDisciplines} />
      </div>
    </section>
  );
}
