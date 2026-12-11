"use client";

import { useState, type FormEvent } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { download, parseCsv } from "./engine";
import { validateRows } from "./validation";

export default function QualityCheck() {
  const [csv, setCsv] = useState<string[][]>([]);
  const [filename, setFilename] = useState("");
  const [error, setError] = useState("");
  const [report, setReport] = useState<ReturnType<typeof validateRows> | null>(null);
  const [numericColumn, setNumericColumn] = useState(-1);
  const headers = csv[0] ?? [];
  const title = (column: number) => headers[column] || `Column ${column + 1}`;

  async function load(file: File | undefined) {
    setCsv([]);
    setReport(null);
    setNumericColumn(-1);
    setError("");
    if (!file) return;
    try {
      if (file.size > 1_000_000) throw new Error("Choose a CSV smaller than 1 MB.");
      setCsv(parseCsv((await file.text()).replace(/^\uFEFF/, "")));
      setFilename(file.name);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Unable to read the file.");
    }
  }

  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const lower = fields.get("min");
    const upper = fields.get("max");
    const min = lower ? Number(lower) : null;
    const max = upper ? Number(upper) : null;
    if (min !== null && max !== null && min > max) {
      setReport(null);
      setError("The minimum must be less than or equal to the maximum.");
      return;
    }
    setError("");
    setReport(validateRows(csv.slice(1), fields.getAll("required").map(Number), Number(fields.get("id")), numericColumn, min, max));
  }

  return <div className="grid gap-5">
    <Field label="Upload a field dataset (CSV)"><input className={input} type="file" accept=".csv,text/csv" onChange={event => void load(event.target.files?.[0])} /></Field>
    {error && <p role="alert">{error}</p>}
    {headers.length > 0 && <form className="grid gap-5" onSubmit={run} onChange={() => setReport(null)}>
      <fieldset className="rounded-lg border border-[color:var(--line)] p-4">
        <legend className="px-2 font-semibold">Required fields</legend>
        <div className="grid gap-2 sm:grid-cols-2">{headers.map((_, column) => <label className="flex gap-2" key={column}><input name="required" type="checkbox" value={column} />{title(column)}</label>)}</div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Unique ID field"><select name="id" className={input}><option value="-1">None</option>{headers.map((_,column) => <option value={column} key={column}>{title(column)}</option>)}</select></Field>
        <Field label="Numeric field"><select className={input} value={numericColumn} onChange={event => setNumericColumn(+event.target.value)}><option value="-1">None</option>{headers.map((_,column) => <option value={column} key={column}>{title(column)}</option>)}</select></Field>
        {numericColumn >= 0 && <>
          <Field label="Minimum (optional)"><input type="number" step="any" name="min" className={input} /></Field>
          <Field label="Maximum (optional)"><input type="number" step="any" name="max" className={input} /></Field>
        </>}
      </div>
      <button className={button}>Run checks</button>
    </form>}
    {report && <>
      <Result>{csv.length - 1} records checked · {new Set(report.map(issue => issue.record)).size} flagged records · {report.length} findings</Result>
      {report.length > 0 && <div className="overflow-x-auto"><table className="w-full text-left">
        <caption className="text-left">Showing {Math.min(50, report.length)} of {report.length} findings</caption>
        <thead><tr>{["Record", "Field", "Finding"].map(label => <th scope="col" className="p-2" key={label}>{label}</th>)}</tr></thead>
        <tbody>{report.slice(0, 50).map((issue, index) => <tr key={index} className="border-t border-[color:var(--line)]"><td className="p-2">{issue.record}</td><td className="p-2">{title(issue.column)}</td><td className="p-2">{issue.type}</td></tr>)}</tbody>
      </table></div>}
      <button className={button} onClick={() => download("field-data-findings.json", JSON.stringify({ source: filename, recordCount: csv.length - 1, findings: report.map(issue => ({ record: issue.record, column: issue.column + 1, field: title(issue.column), issue: issue.type })) }, null, 2), "application/json")}>Export findings</button>
    </>}
  </div>;
}
