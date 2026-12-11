import { PageShell } from "@/components/page-shell";
import DataWorkspace from "@/cynexsys-platform/corridor-climate";

export const metadata = { title: "ClimateIQ" };

export default function WorkspacePage() {
  return (
    <PageShell eyebrow="ClimateIQ" title="Daily temperature forecasting" description="Fit a forecast to your own daily temperature observations and export the results.">
      <DataWorkspace project="climateiq" />
    </PageShell>
  );
}
