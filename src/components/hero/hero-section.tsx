import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { visibility } from "@/data/visibility";

export function HeroSection({ title, summary, resume }: { title: string; summary: string; resume: string }) {
  return <section id="top" className="portfolio-intro">
    <div className="section-shell">
      <div className="intro-content">
        <div>
          <p className="intro-kicker">Harvey Mudd College / B.S. Engineering / 2028</p>
          <h1>David Liu<span className="text-primary">.</span></h1>
          <p className="intro-description">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{summary}</p>
          <div className="intro-links">
            {visibility.resume && <a href={resume} download><Download size={17} />Resume</a>}
            <a href="#contact">Contact <ArrowUpRight size={17} /></a>
            <span className="text-xs text-muted-foreground">Open to internships</span>
          </div>
        </div>
        <figure>
          <Image src={profile.headshotPath} alt="David Liu" width={160} height={160} priority className="aspect-square w-full rounded-lg object-cover" />
        </figure>
      </div>
    </div>
  </section>;
}
