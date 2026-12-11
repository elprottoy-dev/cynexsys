import { PageShell } from "@/components/page-shell";
import PortfolioAnalysis from "@/cynexsys-platform/portfolio-analysis";

export const metadata = { title: "Krishoker Shor" };

export default function WorkspacePage() {
  return <PageShell eyebrow="Krishoker Shor" title="Soil moisture monitoring" description="Review recent plot readings and flag low moisture.">
    <PortfolioAnalysis project="krishoker-shor" />
  </PageShell>;
}
