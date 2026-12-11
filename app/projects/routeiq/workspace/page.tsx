import { PageShell } from "@/components/page-shell";
import DataWorkspace from "@/cynexsys-platform/corridor-climate";

export const metadata = { title: "RouteIQ" };

export default function WorkspacePage() {
  return (
    <PageShell eyebrow="RouteIQ" title="Corridor travel-time analysis" description="Rank corridors by observed travel time and calculate delay against free-flow speeds.">
      <DataWorkspace project="routeiq" />
    </PageShell>
  );
}
