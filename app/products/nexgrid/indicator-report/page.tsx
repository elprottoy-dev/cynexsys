import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import Reporting from "@/cynexsys-platform/reporting";

export default function IndicatorReport() {
  return <PageShell eyebrow="Nexgrid" title="Survey indicator reporting" description="Import a KoboToolbox CSV, compare indicator rates across sites and export aggregate results. Files are processed in your browser.">
    <GlassCard className="p-5 md:p-8"><Reporting /></GlassCard>
    <Link href="/products/nexgrid/workspace" className="mt-6 inline-block text-cyan-400">Open Nexgrid workspace</Link>
  </PageShell>;
}
