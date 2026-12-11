import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import Assistant from "@/cynexsys-platform/assistant";

export const metadata: Metadata = { title: "Cynexsys Assistant", description: "Draft, summarize, and ask questions in a team workspace." };

export default function AssistantPage() {
  return <PageShell eyebrow="Cynexsys Platform" title="Cynexsys Assistant" description="Draft, summarize, and ask questions about reference material from a shared-seat workspace.">
    <GlassCard className="p-5 md:p-8"><Assistant /></GlassCard>
  </PageShell>;
}
