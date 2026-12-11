import { PageShell } from "@/components/page-shell";
import Spendox from "@/cynexsys-platform/spendox";

export const metadata = { title: "SpendoX Expense Tracker" };

export default function SpendoxPage() {
  return (
    <PageShell eyebrow="SpendoX" title="Expense tracker" description="Track your expenses in BDT and view spending by category.">
      <Spendox />
    </PageShell>
  );
}
