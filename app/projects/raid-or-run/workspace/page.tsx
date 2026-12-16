import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { Raid } from "@/components/project-demos/interactive";
import { GlassCard } from "@/components/ui";

export const metadata: Metadata = { title: "RAID or RUN | Local match" };

export default function RaidOrRunWorkspace() {
  return (
    <PageShell
      eyebrow="Local two-player match"
      title="RAID or RUN"
      description="Share one device and take turns over six rounds. The player with the most points wins."
    >
      <GlassCard className="grid gap-5 p-6 md:p-8">
        <p className="text-[color:var(--muted)]">
          A raid costs one supply and earns two points per supply taken. Both players need supplies for a raid. Running adds two supplies and one point.
        </p>
        <Raid />
      </GlassCard>
    </PageShell>
  );
}
