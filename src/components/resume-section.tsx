import { Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeSection() {
  const resume = profile.resumePath;
  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-14">
      <div className="section-shell">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="resume-heading" className="text-2xl font-semibold">Resume</h2>
            <p className="mt-2 text-sm text-muted-foreground">{profile.degree}, {profile.school}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <a href={resume} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline">
              Open PDF <ExternalLink size={16} aria-hidden />
            </a>
            <a href={resume} download className="inline-flex min-h-11 items-center gap-2 rounded bg-primary px-4 text-primary-foreground hover:underline">
              <Download size={16} aria-hidden /> Download PDF
            </a>
          </div>
        </div>
        <iframe
          className="h-[min(80vh,960px)] w-full rounded-lg border bg-muted"
          src={`${resume}#toolbar=1&navpanes=0`}
          loading="lazy"
          title="David Liu Engineering Resume"
        />
      </div>
    </section>
  );
}
