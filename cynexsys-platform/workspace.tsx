"use client";

import { useEffect, useState, type FormEvent } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { download, parseCsv, searchDocuments } from "./engine";

function useWorkspace<T>(name: string, initial: T) {
  const key = `cynexsys-platform:${name}:1`;
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored));
    } catch { setStorageError(true); }
    setReady(true);
  }, [key]);
  function update(next: T) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setStorageError(false);
    } catch { setStorageError(true); }
    setValue(next);
  }
  return { value, update, ready, storageError };
}

function StorageStatus({ failed }: { failed: boolean }) {
  return failed ? <p role="alert">Browser storage is unavailable. Export your work before leaving this page.</p> : null;
}

type Document = { id: string; title: string; body: string };

export function Synapse() {
  const { value: docs, update, ready, storageError } = useWorkspace<Document[]>("synapse", []);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const active = docs.find(doc => doc.id === selected);
  const matches = searchDocuments(docs, query);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    const body = String(data.get("body")).trim();
    if (!title || !body) return;
    if (active) update(docs.map(doc => doc.id === active.id ? { ...doc, title, body } : doc));
    else update([...docs, { id: crypto.randomUUID(), title, body }]);
    setSelected(null);
    event.currentTarget.reset();
  }
  if (!ready) return <p>Loading workspace…</p>;
  return <div className="grid gap-6">
    <StorageStatus failed={storageError} />
    <form key={selected ?? "new"} className="grid gap-3" onSubmit={save}>
      <Field label="Document title"><input className={input} name="title" required maxLength={150} defaultValue={active?.title} /></Field>
      <Field label="Document text"><textarea className={input} name="body" rows={7} required maxLength={100000} defaultValue={active?.body} /></Field>
      <div className="flex flex-wrap gap-3"><button className={button}>{active ? "Save changes" : "Add document"}</button>{active && <button type="button" className={button} onClick={() => setSelected(null)}>Cancel edit</button>}</div>
    </form>
    <Field label="Search your documents"><input className={input} value={query} onChange={event => setQuery(event.target.value)} /></Field>
    {query.trim() && <Result>{matches.length ? <ol className="grid gap-4">{matches.map(({document,excerpt,index}) => <li key={`${document.id}-${index}`}><button className="font-semibold text-cyan-400" onClick={() => setSelected(document.id)}>{document.title} · passage {index + 1}</button><p className="whitespace-pre-wrap break-words">{excerpt}</p></li>)}</ol> : "No matching passages."}</Result>}
    <ul className="grid gap-2">{docs.map(doc => <li className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--line)] pb-2" key={doc.id}><span>{doc.title}</span><div className="flex gap-3"><button className="text-cyan-400" onClick={() => setSelected(doc.id)}>Edit</button><button className="text-cyan-400" onClick={() => { if (window.confirm(`Delete ${doc.title}?`)) { update(docs.filter(item => item.id !== doc.id)); if (selected === doc.id) setSelected(null); } }}>Delete</button></div></li>)}</ul>
    <button className={button} disabled={!docs.length} onClick={() => download("synapse-documents.json", JSON.stringify(docs, null, 2), "application/json")}>Export documents</button>
  </div>;
}

type Task = { id: string; title: string; owner: string; due: string; complete: boolean };
export function Omnia() {
  const { value: tasks, update, ready, storageError } = useWorkspace<Task[]>("omnia", []);
  const [filter, setFilter] = useState("all");
  const visible = tasks.filter(task => filter === "all" || task.complete === (filter === "done")).sort((a,b) => (a.due || "9999").localeCompare(b.due || "9999"));
  if (!ready) return <p>Loading workspace…</p>;
  return <div className="grid gap-5">
    <StorageStatus failed={storageError} />
    <form className="grid items-end gap-3 md:grid-cols-4" onSubmit={event => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      const title = String(fields.get("title")).trim();
      if (!title) return;
      update([...tasks,{ id: crypto.randomUUID(), title, owner: String(fields.get("owner")).trim(), due: String(fields.get("due")), complete: false }]);
      event.currentTarget.reset();
    }}>
      <Field label="Task"><input className={input} name="title" required maxLength={200} /></Field>
      <Field label="Owner"><input className={input} name="owner" maxLength={80} /></Field>
      <Field label="Due date"><input className={input} name="due" type="date" /></Field>
      <button className={button}>Add task</button>
    </form>
    <Result>{tasks.filter(task => task.complete).length} of {tasks.length} tasks completed</Result>
    <Field label="Show tasks"><select className={input} value={filter} onChange={event => setFilter(event.target.value)}><option value="all">All</option><option value="open">Open</option><option value="done">Completed</option></select></Field>
    <ul className="grid gap-3">{visible.map(task => <li key={task.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--line)] pb-2">
      <label className="flex items-center gap-3"><input type="checkbox" checked={task.complete} onChange={event => update(tasks.map(row => row.id === task.id ? {...row,complete: event.target.checked} : row))} />{task.title}{task.owner && ` · ${task.owner}`}{task.due && ` · ${task.due}`}</label><button className="text-cyan-400" aria-label={`Remove ${task.title}`} onClick={() => { if (window.confirm(`Remove ${task.title}?`)) update(tasks.filter(row => row.id !== task.id)); }}>Remove</button>
    </li>)}</ul>
    <button className={button} disabled={!tasks.length} onClick={() => download("omnia-tasks.json",JSON.stringify(tasks,null,2),"application/json")}>Export task register</button>
  </div>;
}

export function Nexgrid() {
  const { value: csv, update, ready, storageError } = useWorkspace("nexgrid", "");
  const [rows, setRows] = useState<string[][]>([]);
  const [column, setColumn] = useState(0);
  const [error, setError] = useState("");
  const data = rows.slice(1);
  const values = data.map(row => row[column]?.trim() ?? "").filter(Boolean);
  const numbers = values.map(Number).filter(Number.isFinite);
  function analyze(text: string) {
    try {
      if (text.length > 750000) throw new Error("CSV must be 750,000 characters or smaller.");
      const parsed = parseCsv(text.replace(/^\uFEFF/, ""));
      setRows(parsed);
      setColumn(0);
      update(text);
      setError("");
    } catch (problem) {
      setRows([]);
      setError(problem instanceof Error ? problem.message : "The CSV could not be read.");
    }
  }
  if (!ready) return <p>Loading workspace…</p>;
  return <div className="grid gap-5">
    <StorageStatus failed={storageError} />
    <form className="grid gap-3" onSubmit={event => { event.preventDefault(); analyze(String(new FormData(event.currentTarget).get("csv"))); }}>
      <Field label="CSV with header row"><textarea className={input} rows={8} name="csv" required maxLength={750000} defaultValue={csv} /></Field>
      <button className={button}>Profile CSV</button>
    </form>
    {error && <p role="alert">{error}</p>}
    {rows.length > 0 && <>
      <Field label="Profile column"><select className={input} value={column} onChange={event => setColumn(Number(event.target.value))}>{rows[0].map((header, index) => <option value={index} key={index}>{header || `Column ${index + 1}`}</option>)}</select></Field>
      <Result>{data.length} rows · {data.length - values.length} blanks · {new Set(values).size} distinct nonblank values{numbers.length > 0 && numbers.length === values.length && ` · Mean ${(numbers.reduce((sum,value) => sum + value / numbers.length,0)).toLocaleString()}`}</Result>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><caption className="text-left">First {Math.min(15, data.length)} data rows</caption><thead><tr>{rows[0].map((cell,index) => <th className="p-2" key={index}>{cell || `Column ${index + 1}`}</th>)}</tr></thead><tbody>{data.slice(0,15).map((row,index) => <tr key={index}>{row.map((cell,col) => <td className="max-w-60 break-words p-2" key={col}>{cell}</td>)}</tr>)}</tbody></table></div>
      <button className={button} onClick={() => download("nexgrid-data.json",JSON.stringify({ headers: rows[0], rows: data },null,2),"application/json")}>Export as JSON</button>
    </>}
  </div>;
}

type Request = { id: string; title: string; status: "submitted" | "approved" | "rejected"; history: string[] };
export function Autoforge() {
  const { value: requests, update, ready, storageError } = useWorkspace<Request[]>("autoforge", []);
  if (!ready) return <p>Loading workspace…</p>;
  function decide(id: string, status: "approved" | "rejected") {
    update(requests.map(request => request.id === id && request.status === "submitted" ? { ...request, status, history: [...request.history, `${new Date().toISOString()} · ${status}`] } : request));
  }
  return <div className="grid gap-5">
    <StorageStatus failed={storageError} />
    <form className="grid items-end gap-3 sm:grid-cols-[1fr_auto]" onSubmit={event => {
      event.preventDefault();
      const title = String(new FormData(event.currentTarget).get("title")).trim();
      if (!title) return;
      update([{ id: crypto.randomUUID(), title, status: "submitted", history: [`${new Date().toISOString()} · submitted`] }, ...requests]);
      event.currentTarget.reset();
    }}><Field label="Request description"><input className={input} name="title" required maxLength={250} /></Field><button className={button}>Submit for review</button></form>
    <Result>{requests.filter(request => request.status === "submitted").length} awaiting review</Result>
    {requests.map(request => <article className="grid gap-3 rounded-xl border border-[color:var(--line)] p-4" key={request.id}>
      <h2 className="font-semibold">{request.title} · {request.status}</h2>
      {request.status === "submitted" && <div className="flex gap-3"><button className={button} onClick={() => decide(request.id,"approved")}>Approve</button><button className={button} onClick={() => decide(request.id,"rejected")}>Reject</button></div>}
      <details><summary>Activity log</summary><ul>{request.history.map(entry => <li key={entry}>{entry}</li>)}</ul></details>
    </article>)}
    <button className={button} disabled={!requests.length} onClick={() => download("autoforge-requests.json",JSON.stringify(requests,null,2),"application/json")}>Export requests and activity</button>
  </div>;
}
