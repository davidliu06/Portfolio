import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { electricalProjects, type ElectricalProject } from "@/data/electrical";
import { ElectricalProjectLink } from "@/components/projects/electrical-project-link";
import { PcbScrollStory } from "@/components/pcb-scroll-story";
import { visibility } from "@/data/visibility";
import "@/styles/pcb-story.css";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return electricalProjects.map(project => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = electricalProjects.find(item => item.id === slug);
  if (!project) return {};
  return {
    title: `${project.shortTitle} | David Liu`,
    description: project.summary,
    alternates: { canonical: `https://david-s-portfolio-eta.vercel.app/electrical/${project.id}` },
  };
}

export default async function ElectricalProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project: ElectricalProject | undefined = electricalProjects.find(item => item.id === slug);
  if (!project) notFound();

  return (
    <>
      <a href="#project-content" className="skip-link">Skip to project</a>
      <header className="border-b border-border">
        <nav aria-label="Project navigation" className="section-shell flex min-h-16 flex-wrap items-center justify-between gap-4 py-3 text-sm font-medium">
          <ElectricalProjectLink />
          <Link href="/#projects" className="py-2">All projects</Link>
        </nav>
      </header>
      {project.id === "pcb-business-card" && visibility.cardAnimation && <PcbScrollStory />}
      <main id="project-content" tabIndex={-1} className="section-shell py-10 sm:py-14">
        <p className="text-sm font-medium text-primary">{project.status}</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl">{project.name}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{project.description}</p>
        {project.demoVideoId && <a href="#demo-heading" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4">Watch demonstration</a>}
        <figure className="mt-8">
          <a href={project.image} target="_blank" rel="noreferrer" aria-label={`Open full-size image of ${project.shortTitle}`} className="relative block aspect-[4/3] max-h-[620px] overflow-hidden rounded-lg border border-border bg-muted sm:aspect-[16/9]">
            <Image src={project.image} alt={project.imageAlt} fill priority sizes="(min-width: 1200px) 1120px, 100vw" className="object-contain p-4" />
          </a>
          <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">{project.imageCaption}</figcaption>
        </figure>
        <div className="grid gap-8 border-b border-border py-8 md:grid-cols-[2fr_1fr]">
          <p className="text-base leading-7 text-muted-foreground">{project.details}</p>
          <div><h2 className="text-lg font-semibold">Technologies</h2><p className="mt-3 text-sm leading-7 text-primary">{project.technologies.join(" / ")}</p></div>
        </div>
        <section aria-labelledby="design-heading" className="py-10">
          <h2 id="design-heading" className="text-2xl font-semibold">Design decisions</h2>
          <div className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {project.choices.map(choice => <div key={choice.title}><h3 className="text-lg font-semibold">{choice.title}</h3><p className="mt-3 text-base leading-7 text-muted-foreground">{choice.body}</p></div>)}
          </div>
        </section>
        {project.demoVideoId && <section aria-labelledby="demo-heading" className="border-t border-border py-10">
          <h2 id="demo-heading" className="text-2xl font-semibold">Demonstration</h2>
          <iframe title={`${project.shortTitle} demonstration`} src={`https://www.youtube-nocookie.com/embed/${project.demoVideoId}`} className="mt-6 aspect-[9/16] w-full max-w-sm rounded-lg border border-border" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          <a href={`https://www.youtube.com/shorts/${project.demoVideoId}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block py-2 text-primary underline underline-offset-4">Watch on YouTube</a>
        </section>}
        {project.gallery && <div className="border-t border-border py-10">
          {project.gallery.map(figure => <figure key={figure.image}><a href={figure.image} target="_blank" rel="noreferrer" aria-label="Open full-size assembly drawing" className="relative block aspect-square max-h-[700px] bg-white"><Image src={figure.image} alt={figure.caption} fill sizes="(min-width: 1200px) 700px, 100vw" className="object-contain" /></a><figcaption className="mt-3 text-sm leading-6 text-muted-foreground">{figure.caption}</figcaption></figure>)}
        </div>}
        <section aria-labelledby="skills-heading" className="grid gap-8 border-t border-border py-10 md:grid-cols-2">
          <div><h2 id="skills-heading" className="text-xl font-semibold">Skills &amp; lessons learned</h2><p className="mt-4 text-base leading-7 text-muted-foreground">{project.skills}</p></div>
          <div><h2 className="text-xl font-semibold">Validation &amp; current status</h2><p className="mt-4 text-base leading-7 text-muted-foreground">{project.testing}</p></div>
        </section>
        <nav aria-label="More electrical projects" className="flex flex-wrap gap-5 border-t border-border pt-8 text-primary">
          {electricalProjects.filter(item => item.id !== project.id).map(item => <ElectricalProjectLink key={item.id} href={`/electrical/${item.id}`}>{item.shortTitle}</ElectricalProjectLink>)}
        </nav>
      </main>
    </>
  );
}
