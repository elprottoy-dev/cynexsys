"use client";

import { useState } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { download, parseCsv } from "./engine";

export default function Reporting() {
  const [rows, setRows] = useState<string[][]>([]);
  const [site, setSite] = useState(0);
  const [indicator, setIndicator] = useState(1);
  const [target, setTarget] = useState("yes");
  const [error, setError] = useState("");
  const [source, setSource] = useState("");
  const data = rows.slice(1);
  const groups = new Map<string, { responses: number; matching: number; missing: number }>();
  for (const row of data) {
    const group = row[site].trim() || "(missing group)";
    const value = row[indicator].trim();
    const totals = groups.get(group) ?? { responses: 0, matching: 0, missing: 0 };
    totals.responses += Number(Boolean(value));
    totals.matching += Number(Boolean(value) && value.toLowerCase() === target.trim().toLowerCase());
    totals.missing += Number(!value);
    groups.set(group, totals);
  }
  const report = Array.from(groups, ([group, counts]) => ({
    group,
    ...counts,
    percentage: counts.responses ? Math.round(10000 * counts.matching / counts.responses) / 100 : null,
  })).sort((left, right) => left.group.localeCompare(right.group));

  async function importFile(file: File | undefined) {
    setRows([]);
    setError("");
    setSource("");
    if (!file) return;
    try {
      if (file.size > 1_000_000) throw new Error("Choose a CSV smaller than 1 MB.");
      const parsed = parseCsv((await file.text()).replace(/^\uFEFF/, ""));
      if (parsed[0].length < 2) throw new Error("Include at least two columns.");
      setRows(parsed);
      setSource(file.name);
      setSite(0);
      setIndicator(1);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "The file could not be imported.");
    }
  }

  return <div className="grid gap-5">
    <Field label="Upload a KoboToolbox CSV export"><input type="file" className={input} accept=".csv,text/csv" onChange={event => void importFile(event.target.files?.[0])} /></Field>
    {error && <p role="alert">{error}</p>}
    {rows.length > 0 && <>
      <div className="grid gap-3 md:grid-cols-3">
        <Field label="Group by"><select className={input} value={site} onChange={event => setSite(+event.target.value)}>{rows[0].map((header,index) => <option key={index} value={index}>{header || `Column ${index + 1}`}</option>)}</select></Field>
        <Field label="Indicator"><select className={input} value={indicator} onChange={event => setIndicator(+event.target.value)}>{rows[0].map((header,index) => <option key={index} value={index}>{header || `Column ${index + 1}`}</option>)}</select></Field>
        <Field label="Response to count"><input className={input} value={target} onChange={event => setTarget(event.target.value)} /></Field>
      </div>
      {!target.trim() ? <p>Enter the response value to count.</p> : <>
        <Result>{data.length} submissions · {groups.size} groups. Rates use nonblank responses as the denominator.</Result>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr>{["Group", "Matching", "Responses", "Blank", "Rate"].map(label => <th scope="col" className="p-2" key={label}>{label}</th>)}</tr></thead>
            <tbody>{report.map(row => <tr className="border-t border-[color:var(--line)]" key={row.group}>
              <th scope="row" className="p-2">{row.group}</th><td className="p-2">{row.matching}</td><td className="p-2">{row.responses}</td><td className="p-2">{row.missing}</td><td className="p-2">{row.percentage === null ? "—" : `${row.percentage}%`}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <button className={button} onClick={() => download("indicator-report.json", JSON.stringify({ source, groupColumn: rows[0][site], indicatorColumn: rows[0][indicator], response: target.trim(), groups: report }, null, 2), "application/json")}>Export aggregated report</button>
      </>}
    </>}
  </div>;
}
