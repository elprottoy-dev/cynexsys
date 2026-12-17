import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { FeedingWorkspace } from "@/cynexsys-platform/learning-feeding";

export const metadata: Metadata = { title: "AquaSmart Feeder | Feeding Schedule Planner" };

export default function AquaSmartWorkspace() {
  return (
    <PageShell
      eyebrow="AquaSmart Feeder"
      title="Feeding Schedule Planner"
      description="Divide a daily feed allowance among local feeding times and export the schedule as CSV. Feeder control and telemetry are pending physical device validation."
    >
      <GlassCard className="p-6 md:p-8">
        <FeedingWorkspace />
      </GlassCard>
    </PageShell>
  );
}
