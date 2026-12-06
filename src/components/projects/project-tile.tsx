import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

type ProjectTileProps = {
  href: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  metadata?: string;
  outcome?: string;
  priority?: boolean;
  technologies: readonly string[];
};

export function ProjectTile({ href, title, summary, image, imageAlt, metadata, technologies, outcome, priority = false }: ProjectTileProps) {
  return (
    <Link href={href} aria-label={`View ${title}`} className="project-tile group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-border bg-muted">
        {image ? <Image src={image} alt={imageAlt ?? title} fill priority={priority} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-contain p-3 transition-transform duration-300 motion-safe:group-hover:scale-[1.03]" /> : <div className="grid h-full place-items-center text-muted-foreground"><FileText size={32} aria-hidden /></div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {metadata && <p className="text-xs leading-5 text-muted-foreground">{metadata}</p>}
        <div className="mt-2 flex items-start justify-between gap-3"><h3 className="text-xl font-semibold leading-snug group-hover:text-primary">{title}</h3><ArrowUpRight size={18} className="mt-1 shrink-0 text-primary" aria-hidden /></div>
        {outcome && <p className="mt-3 text-sm font-medium leading-6 text-foreground">{outcome}</p>}
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{summary}</p>
        <p className="mt-auto pt-5 text-xs leading-5 text-primary">{technologies.slice(0, 3).join(" / ")}</p>
      </div>
    </Link>
  );
}
