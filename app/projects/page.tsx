import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { projects } from "@/lib/site";
import ProjectsShowcase from "./projects-showcase";

export const metadata: Metadata = {
  title: "Projects",
  description: "A showcase of AI, web, platform, IoT, immersive, and software engineering projects delivered by Cynexsys.",
};

export default function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Projects"
      title="Cynexsys project portfolio"
      description="Explore case studies, try interactive demos, and view their source on GitHub."
    >
      <ProjectsShowcase items={projects} />
    </PageShell>
  );
}
