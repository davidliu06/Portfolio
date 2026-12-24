import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { Experience } from "@/types/portfolio";
import type { PortfolioKey } from "@/data/portfolios";

export function ExperienceSection({ items, summary, focus }: { items: Experience[]; summary: string; focus: PortfolioKey }) {
  return <section id="experience" aria-labelledby="experience-heading" className="py-14">
    <div className="section-shell">
      <div className="mb-8">
        <h2 id="experience-heading" className="text-2xl font-semibold">Experience &amp; engineering teams</h2>
        <p className="mt-3 text-sm text-muted-foreground">{summary}</p>
      </div>
      <div className="grid gap-x-12 md:grid-cols-2">
        {items.map(item => {
          const highlight = item.highlightByFocus?.[focus] ?? item.bullets[0];
          const details = item.bullets.filter(bullet => bullet !== highlight);
          return <article key={`${item.organization}-${item.role}`} className="border-t border-border py-6">
          <p className="text-xs text-muted-foreground">{item.type} / {item.dates}</p>
          <h3 className="mt-2 text-lg font-semibold">{item.organization}</h3>
          <p className="mt-1 text-sm font-medium text-primary">{item.role}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{highlight}</p>
          <details className="group mt-3">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
              Experience details<span className="sr-only"> for {item.organization}, {item.role}</span>
              <ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pt-2">
              {item.image && <Image src={item.image} alt={item.imageAlt ?? item.organization} width={640} height={360} className="mb-4 max-h-56 w-full rounded bg-white object-contain" />}
              <ul className="list-disc space-y-2 pl-4 text-sm leading-6 text-muted-foreground">
                {details.map(bullet => <li key={bullet}>{bullet}</li>)}
              </ul>
              <p className="mt-4 text-xs leading-6 text-primary">{item.tools.join(" / ")}</p>
              <p className="mt-2 text-xs text-muted-foreground">{item.location}</p>
            </div>
          </details>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
