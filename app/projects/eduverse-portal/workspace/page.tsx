import { PageShell } from "@/components/page-shell";
import { LearningWorkspace } from "@/cynexsys-platform/learning-feeding";

export const metadata = { title: "EduVerse Portal" };

export default function EduVersePage() {
  return <PageShell eyebrow="EduVerse Portal" title="Renewable Energy Basics" description="Study three lessons, pass the assessment, and download a personal completion record.">
    <LearningWorkspace />
  </PageShell>;
}
