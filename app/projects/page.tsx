import type { Metadata } from "next";
import Link from "next/link";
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
      <Link href="/projects/ui-ux" className="mb-6 inline-block rounded-lg border border-cyan-300/40 px-5 py-3 font-semibold text-cyan-300">View UI/UX gallery</Link>
      <ProjectsShowcase items={projects} />
    </PageShell>
  );
}
