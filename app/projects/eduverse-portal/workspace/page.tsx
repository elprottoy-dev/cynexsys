import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { LearningWorkspace } from "@/cynexsys-platform/learning-feeding";

export const metadata: Metadata = { title: "EduVerse | Renewable Energy Basics" };

export default function EduVerseWorkspace() {
  return (
    <PageShell
      eyebrow="EduVerse Portal"
      title="Renewable Energy Basics"
      description="Study three short lessons, take the assessment, and download a completion record. Course completion is saved in this browser."
    >
      <GlassCard className="p-6 md:p-8">
        <LearningWorkspace />
      </GlassCard>
    </PageShell>
  );
}
