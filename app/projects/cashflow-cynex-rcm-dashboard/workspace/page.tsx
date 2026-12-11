import { PageShell } from "@/components/page-shell";
import PortfolioAnalysis from "@/cynexsys-platform/portfolio-analysis";

export const metadata = { title: "CashFlow Cynex" };

export default function WorkspacePage() {
  return <PageShell eyebrow="CashFlow Cynex" title="Claim reconciliation" description="Compare billed and collected amounts across claim references.">
    <PortfolioAnalysis project="cashflow-cynex-rcm-dashboard" />
  </PageShell>;
}
