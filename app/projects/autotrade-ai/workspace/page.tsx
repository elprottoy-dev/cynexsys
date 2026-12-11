import { PageShell } from "@/components/page-shell";
import PortfolioAnalysis from "@/cynexsys-platform/portfolio-analysis";

export const metadata = { title: "AutoTrade.AI" };

export default function WorkspacePage() {
  return <PageShell eyebrow="AutoTrade.AI" title="Paper backtesting" description="Simulate a price trend strategy on historical data.">
    <PortfolioAnalysis project="autotrade-ai" />
  </PageShell>;
}
