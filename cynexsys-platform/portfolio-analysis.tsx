"use client";

import { useState, type FormEvent } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { analyzeSoil, claimHeader, paperBacktest, priceHeader, reconcileClaims, soilHeader } from "@/lib/portfolio-analysis";

const titles = {
  "cashflow-cynex-rcm-dashboard": ["CashFlow Cynex", "Claim reconciliation", claimHeader],
  "krishoker-shor": ["Krishoker Shor", "Soil moisture monitoring", soilHeader],
  "autotrade-ai": ["AutoTrade.AI", "Paper backtesting", priceHeader],
} as const;

type Project = keyof typeof titles;

const format = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
const bdt = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });
type Report = { summary: string; headers: string[]; rows: string[][] };

export default function PortfolioAnalysis({ project }: { project: Project }) {
  const [report, setReport] = useState<Report>();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function analyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setReport(undefined);
    setMessage("");
    try {
      const file = form.get("file");
      if (!(file instanceof File) || !file.size || file.size > 2_000_000) throw new Error("Choose a CSV file up to 2 MB.");
      const csv = await file.text();
      if (project === "cashflow-cynex-rcm-dashboard") {
        const claims = reconcileClaims(csv);
        const owed = claims.reduce((sum, claim) => sum + claim.outstanding, 0);
        setReport({
          summary: `${claims.length} claims · ${bdt.format(owed / 100)} outstanding`,
          headers: ["Reference", "Billed", "Collected", "Outstanding"],
          rows: claims.map(row => [row.id, bdt.format(row.billed / 100), bdt.format(row.collected / 100), bdt.format(row.outstanding / 100)]),
        });
      } else if (project === "krishoker-shor") {
        const plots = analyzeSoil(csv, Number(form.get("threshold")));
        setReport({
          summary: `${plots.filter(plot => plot.below).length} of ${plots.length} plots below threshold`,
          headers: ["Plot", "Latest reading", "Moisture", "Status"],
          rows: plots.map(plot => [plot.plot, plot.date, `${format.format(plot.moisture)}%`, plot.below ? "Below threshold" : "At or above threshold"]),
        });
      } else {
        const starting = Number(form.get("balance"));
        const result = paperBacktest(csv, starting, Number(form.get("fee")));
        setReport({
          summary: `Ending balance ${format.format(result.equity)} · Return ${format.format((result.equity / starting - 1) * 100)}% · Maximum daily drawdown ${format.format(result.drawdown * 100)}%`,
          headers: ["Date", "Side", "Execution price"],
          rows: result.trades.map(trade => [trade.date, trade.side, String(trade.price)]),
        });
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not analyze file.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="grid gap-5">
    <p>CSV header <code className="break-all">{titles[project][2]}</code></p>
    {project === "cashflow-cynex-rcm-dashboard" && <p>Use claim references without patient identifiers. Files are processed in this browser.</p>}
    {project === "krishoker-shor" && <p>Upload dated readings to compare the latest moisture measurement for each plot.</p>}
    {project === "autotrade-ai" && <p>Use daily prices for one instrument. The strategy decides from prior closes and simulates fills at the next open with the selected fee.</p>}
    <form onSubmit={analyze} className="grid max-w-lg gap-3">
      <Field label="CSV file"><input className={input} name="file" type="file" accept=".csv,text/csv" required /></Field>
      {project === "krishoker-shor" && <Field label="Low moisture threshold (%)"><input className={input} name="threshold" type="number" min="0" max="100" step="0.1" defaultValue="30" required /></Field>}
      {project === "autotrade-ai" && <>
        <Field label="Starting balance"><input className={input} name="balance" type="number" min="1" max="1000000000" defaultValue="1000" required /></Field>
        <Field label="Fee per trade (basis points)"><input className={input} name="fee" type="number" min="0" max="1000" defaultValue="10" required /></Field>
      </>}
      <button className={button} disabled={busy}>Analyze CSV</button>
    </form>
    {message && <Result>{message}</Result>}
    {report && <Result>
      <p className="mb-4 font-semibold">{report.summary}</p>
      {report.rows.length ? <div className="overflow-x-auto"><table className="w-full text-left">
        <thead><tr>{report.headers.map(header => <th className="pr-4" key={header}>{header}</th>)}</tr></thead>
        <tbody>{report.rows.map(row => <tr key={row[0]}>{row.map((cell, index) => <td className="pr-4" key={index}>{cell}</td>)}</tr>)}</tbody>
      </table></div> : <p>No trades were triggered.</p>}
    </Result>}
  </div>;
}
