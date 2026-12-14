import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Hospital } from "@/components/project-demos/workflows";
import { GlassCard } from "@/components/ui";

export const metadata: Metadata = { title: "MediCore Suite Practice Workspace" };

export default function MediCoreWorkspace() {
  return (
    <PageShell
      eyebrow="Hospital operations"
      title="MediCore Suite"
      description="Register synthetic encounters, record sample bill payments, and issue supplies. This workspace stores practice records in this browser."
    >
      <GlassCard className="p-6 md:p-8"><Hospital /></GlassCard>
    </PageShell>
  );
}
