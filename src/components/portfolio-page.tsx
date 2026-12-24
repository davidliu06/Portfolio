import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero/hero-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { ResumeSection } from "@/components/resume-section";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { ExperienceSection } from "@/components/timeline/experience-section";
import { visibility } from "@/data/visibility";
import { profile } from "@/data/profile";
import { portfolios, prioritize, type PortfolioKey } from "@/data/portfolios";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { projectIndex } from "@/data/project-index";

export function PortfolioPage({ focus }: { focus: PortfolioKey }) {
  const view = portfolios[focus];
  const projects = prioritize(projectIndex, view.projects, item => item.id).map(item => ({
    ...item,
    href: focus === "general" ? item.href : `${item.href}?from=${focus}`
  }));
  const teams = prioritize(experience, view.teams, item => item.organization);
  const groups = prioritize(skills, view.skills, item => item.category);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="relative z-10">
        <HeroSection title={view.title} summary={view.summary} resume={view.resume} />
        <ProjectsSection projects={projects} electrical={focus === "electrical"} />
        <ExperienceSection items={teams} summary={view.experience} focus={focus} />
        <AboutSection />
        <SkillsSection groups={groups} />
        {visibility.resume && <ResumeSection title={view.title} resume={view.resume} />}
        <ContactSection />
      </main>
      <footer className="relative z-10 border-t py-8">
        <div className="section-shell flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>{profile.name} / {view.title}</p>
          <a href="mailto:davidliu@g.hmc.edu">davidliu@g.hmc.edu</a>
        </div>
      </footer>
    </>
  );
}
