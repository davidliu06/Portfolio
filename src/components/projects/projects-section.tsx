import { projects } from "@/data/projects";
import { ProjectTile } from "@/components/projects/project-tile";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-14">
      <div className="section-shell">
        <div className="mb-7 flex items-baseline justify-between gap-4">
          <h2 id="projects-heading" className="text-3xl font-semibold">Selected projects</h2>
          <span className="shrink-0 text-sm text-muted-foreground">{projects.length} projects</span>
        </div>
        <div className="project-grid grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <article key={project.slug} className="project-overview min-w-0">
              <ProjectTile href={`/projects/${project.slug}`} title={project.shortTitle} summary={project.summary} image={project.image} imageAlt={project.imageAlt} metadata={project.dates || project.category} technologies={project.technologies} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
