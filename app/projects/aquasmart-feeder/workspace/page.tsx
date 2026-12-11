import { PageShell } from "@/components/page-shell";
import { FeedingWorkspace } from "@/cynexsys-platform/learning-feeding";

export const metadata = { title: "AquaSmart Feeder" };

export default function AquaSmartPage() {
  return <PageShell eyebrow="AquaSmart Feeder" title="Feeding schedule planner" description="Split your chosen daily feed total into timed portions and export the plan for manual use.">
    <FeedingWorkspace />
  </PageShell>;
}
