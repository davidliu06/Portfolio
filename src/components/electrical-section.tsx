import Link from "next/link";
import { ProjectTile } from "@/components/projects/project-tile";
import { electricalProjects } from "@/data/electrical";

export function ElectricalSection({ standalone = false, excludeCard = false }: { standalone?: boolean; excludeCard?: boolean }) {
  const visibleProjects = electricalProjects.filter(project => !excludeCard || project.id !== "pcb-business-card");
  return (
    <section id="electrical" aria-label="Electrical projects" className={`scroll-mt-20 ${standalone ? "py-8 pb-16" : "py-14"}`}>
      <div className="section-shell">
        {!standalone && <div className="mb-7 flex flex-wrap items-baseline justify-between gap-4"><h2 className="text-3xl font-semibold">Electrical projects</h2><Link href="/electrical" className="text-sm font-medium text-primary underline underline-offset-4">Explore electrical</Link></div>}
        <div className="project-grid grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map(project => (
            <article id={project.id} key={project.id} className="min-w-0 scroll-mt-24">
              <ProjectTile href={`/electrical/${project.id}`} title={project.shortTitle} summary={project.summary} image={project.image} imageAlt={project.imageAlt} metadata={project.status} technologies={project.technologies} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
