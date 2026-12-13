export const categories = ["Food", "Transport", "Housing", "Other"];
export const currency = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });
export type Expense = { id: string; description: string; amount: number; category: string; spent_on: string; original_currency: string | null; original_amount: number | null; bdt_per_unit: number | null };
const colors = ["#a3e635", "#2dd4bf", "#818cf8", "#fb923c"];
const format = (cents: number) => currency.format(cents / 100);
const shortMonth = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export default function Dashboard({ rows, month }: { rows: Expense[]; month: string }) {
  const totals = new Map<string, number>();
  const period = new Map<string, number>();
  for (const row of rows) {
    const cents = Math.round(row.amount * 100);
    const key = month ? row.spent_on : row.spent_on.slice(0, 7);
    totals.set(row.category, (totals.get(row.category) ?? 0) + cents);
    period.set(key, (period.get(key) ?? 0) + cents);
  }
  const slices = categories.map((category, index) => ({ category, color: colors[index], cents: totals.get(category) ?? 0 }));
  const total = slices.reduce((sum, slice) => sum + slice.cents, 0);
  const largest = slices.reduce((top, slice) => slice.cents > top.cents ? slice : top);
  let offset = 0;
  const segments = slices.filter(slice => slice.cents > 0).map(slice => {
    const start = offset;
    offset += slice.cents;
    return `${slice.color} ${start / total * 100}% ${offset / total * 100}%`;
  });
  const trend = [...period].sort(([a], [b]) => a.localeCompare(b));
  const max = trend.reduce((peak, [, cents]) => Math.max(peak, cents), 1);
  return <section className="grid min-w-0 gap-4" aria-label="Spending dashboard">
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {[
        ["Total spent (BDT)", format(total)],
        ["Transactions", rows.length.toLocaleString()],
        ["Average expense", format(rows.length ? Math.round(total / rows.length) : 0)],
        ["Top category", total ? largest.category : "—"],
      ].map(([label, value]) => <div key={label} className="panel metric">
        <p>{label}</p><strong>{value}</strong>
      </div>)}
    </div>
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <section className="panel min-w-0">
        <h2>Spending by category</h2>
        <div className="mt-5 grid items-center gap-5 sm:grid-cols-[minmax(0,9rem)_1fr]">
          <div className="ring mx-auto" aria-hidden="true" style={{ background: segments.length ? `conic-gradient(${segments.join(",")})` : "#263449" }}>
            <div><span>Categories</span><strong>{slices.filter(slice => slice.cents > 0).length}</strong></div>
          </div>
          <ul className="grid min-w-0 gap-2">
            {slices.map(({ category, cents, color }) => <li className="flex flex-wrap justify-between gap-x-3 text-sm" key={category}>
              <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />{category}</span>
              <strong className="break-all text-right tabular-nums">{format(cents)}</strong>
            </li>)}
          </ul>
        </div>
      </section>
      <section className="panel min-w-0">
        <h2>{month ? "Daily spending" : "Monthly spending"}</h2>
        {trend.length ? <ul className="mt-5 grid max-h-60 gap-3 overflow-y-auto pr-2">
          {trend.map(([date, cents]) => <li key={date} className="grid gap-1 text-xs">
            <div className="flex justify-between gap-2">
              <span>{month ? date.slice(8) : `${shortMonth.format(new Date(date + "-01T00:00:00Z"))} ${date.slice(0, 4)}`}</span>
              <strong className="tabular-nums">{format(cents)}</strong>
            </div>
            <div className="trend-track" aria-hidden="true"><div style={{ width: `${cents / max * 100}%` }} /></div>
          </li>)}
        </ul> : <p className="mt-5 text-sm text-slate-400">No spending in this view.</p>}
      </section>
    </div>
  </section>;
}
