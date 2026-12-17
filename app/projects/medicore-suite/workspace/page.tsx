import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { MediCore } from "@/cynexsys-platform/medicore";
import { GlassCard } from "@/components/ui";

export const metadata: Metadata = { title: "MediCore Suite · Clinic Workspace" };

export default function MediCoreWorkspace() {
  return (
    <PageShell
      eyebrow="Hospital operations"
      title="MediCore Suite"
      description="Sign in with your clinic account to test patient registration, encounters, billing, and inventory using synthetic records."
    >
      <GlassCard className="p-6 md:p-8"><MediCore /></GlassCard>
    </PageShell>
  );
}
