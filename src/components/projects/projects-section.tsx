import Link from "next/link";
import { projectDisciplines, type ProjectOverview } from "@/data/project-index";
import { ProjectGallery } from "@/components/projects/project-gallery";

export function ProjectsSection({ projects, electrical }: { projects: ProjectOverview[]; electrical: boolean }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="pb-16 pt-7">
      <div className="section-shell">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="projects-heading" className="text-2xl font-semibold">Selected work</h2>
          {electrical && <Link href="/electrical/pcb-business-card?from=electrical" className="text-sm text-primary underline underline-offset-4">Inside my NFC card</Link>}
        </div>
        <ProjectGallery projects={projects} disciplines={projectDisciplines} />
      </div>
    </section>
  );
}
