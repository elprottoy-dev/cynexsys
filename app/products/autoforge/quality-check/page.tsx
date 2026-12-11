import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import QualityCheck from "@/cynexsys-platform/quality-check";

export default function QualityCheckPage() {
  return <PageShell eyebrow="Autoforge" title="Field Data Quality Checks" description="Check a CSV for missing required fields, duplicate identifiers, and invalid numeric values. Files are processed in your browser.">
    <GlassCard className="p-5 md:p-8"><QualityCheck /></GlassCard>
    <nav className="mt-6 flex flex-wrap gap-5 text-cyan-400" aria-label="Related tools">
      <Link href="/products/autoforge/workspace">Autoforge workspace</Link>
      <Link href="/products/nexgrid/indicator-report">Survey indicator reporting</Link>
      <a href="https://github.com/elprottoy-dev/cynexsys/blob/main/cynexsys-platform/quality-check.tsx">Source on GitHub</a>
    </nav>
  </PageShell>;
}
