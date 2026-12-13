import { PageShell } from "@/components/page-shell";

export const metadata = { title: "CashFlow Cynex revenue cycle" };

// Derived from the original CashFlow Cynex SQL fixtures and monthly KPI query
// (8e04def). Patient identifiers and attributes are omitted.
const claims = [
  { month: "2025-01", payer: "Alpha Health", billed: 100000, paid: 95000, adjustment: 5000, denied: false },
  { month: "2025-01", payer: "Beta Insurance", billed: 150000, paid: 120000, adjustment: 30000, denied: false },
  { month: "2025-01", payer: "GovCare", billed: 80000, paid: 0, adjustment: 0, denied: false },
  { month: "2025-02", payer: "Alpha Health", billed: 200000, paid: 0, adjustment: 0, denied: true },
  { month: "2025-02", payer: "Beta Insurance", billed: 50000, paid: 48000, adjustment: 2000, denied: false },
  { month: "2025-02", payer: "Alpha Health", billed: 220000, paid: 0, adjustment: 0, denied: false },
  { month: "2025-03", payer: "Beta Insurance", billed: 120000, paid: 110000, adjustment: 10000, denied: false },
  { month: "2025-03", payer: "GovCare", billed: 90000, paid: 70000, adjustment: 20000, denied: false },
  { month: "2025-03", payer: "Beta Insurance", billed: 300000, paid: 0, adjustment: 0, denied: true },
  { month: "2025-03", payer: "GovCare", billed: 175000, paid: 0, adjustment: 0, denied: false },
];

const months = [...new Set(claims.map(({ month }) => month))];
const payers = [...new Set(claims.map(({ payer }) => payer))];
const amount = new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 1 });

type Filters = { month?: string | string[]; payer?: string | string[] };

export default async function CashFlowWorkspace({ searchParams }: { searchParams: Promise<Filters> }) {
  const filters = await searchParams;
  const month = typeof filters.month === "string" && months.includes(filters.month) ? filters.month : "";
  const payer = typeof filters.payer === "string" && payers.includes(filters.payer) ? filters.payer : "";
  const selected = claims.filter((claim) => (!month || claim.month === month) && (!payer || claim.payer === payer));
  const totals = selected.reduce((sum, claim) => ({
    billed: sum.billed + claim.billed,
    paid: sum.paid + claim.paid,
    adjustment: sum.adjustment + claim.adjustment,
    denied: sum.denied + Number(claim.denied),
  }), { billed: 0, paid: 0, adjustment: 0, denied: 0 });
  const unpaidClaims = selected
    .filter((claim) => claim.billed - claim.adjustment > claim.paid)
    .sort((first, second) =>
      Number(second.denied) - Number(first.denied) || first.month.localeCompare(second.month),
    );
  const collectible = totals.billed - totals.adjustment;
  const metrics = [
    ["Claims", String(selected.length)],
    ["Billed amount", amount.format(totals.billed / 100)],
    ["Paid amount", amount.format(totals.paid / 100)],
    ["Outstanding balance", amount.format((collectible - totals.paid) / 100)],
    ["Denial rate", selected.length ? percent.format(totals.denied / selected.length) : "Unavailable"],
    ["Net collection rate", collectible > 0 ? percent.format(totals.paid / collectible) : "Unavailable"],
  ];

  return (
    <PageShell eyebrow="Revenue cycle" title="CashFlow Cynex" description="Review collections and denials using synthetic claims from January to March 2025.">
      <form method="get" className="mb-8 flex flex-wrap items-end gap-4">
        <label className="grid gap-2">
          Service month
          <select name="month" defaultValue={month} className="rounded-lg border border-[color:var(--line)] bg-[color:var(--panel)] p-2">
            <option value="">All months</option>
            {months.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="grid gap-2">
          Payer
          <select name="payer" defaultValue={payer} className="rounded-lg border border-[color:var(--line)] bg-[color:var(--panel)] p-2">
            <option value="">All payers</option>
            {payers.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <button type="submit" className="rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950">Apply filters</button>
      </form>
      {selected.length === 0 ? <p>No claims match these filters.</p> : (
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel)] p-5">
              <dt>{label}</dt>
              <dd className="mt-2 text-2xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <section className="mt-8" aria-labelledby="follow-up-heading">
        <h2 id="follow-up-heading" className="text-xl font-semibold">Claims for follow-up</h2>
        {unpaidClaims.length === 0 ? <p className="mt-3">No outstanding balances for these filters.</p> : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left">
              <caption className="mb-3 text-left text-sm text-[color:var(--muted)]">
                Denied claims appear first. Within each status, older service months appear first.
              </caption>
              <thead>
                <tr>
                  {["Service month", "Payer", "Status", "Outstanding balance"].map((label) => (
                    <th scope="col" key={label} className="p-3">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {unpaidClaims.map((claim) => (
                  <tr key={claims.indexOf(claim)} className="border-t border-[color:var(--line)]">
                    <td className="p-3">{claim.month}</td>
                    <td className="p-3">{claim.payer}</td>
                    <td className="p-3">{claim.denied ? "Denied" : "Open balance"}</td>
                    <td className="p-3 tabular-nums">{amount.format((claim.billed - claim.adjustment - claim.paid) / 100)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <p className="mt-6 text-sm text-[color:var(--muted)]">Amounts use the original fixture units. Net collection rate divides payments by billed amounts after adjustments.</p>
    </PageShell>
  );
}
