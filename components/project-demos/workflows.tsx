"use client";

import { useEffect, useState, type ReactNode } from "react";

export const button = "rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50";
export const input = "w-full rounded-lg border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2";
const number = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-1 text-sm font-medium">{label}{children}</label>;
}

export function Result({ children }: { children: ReactNode }) {
  return <div aria-live="polite" className="rounded-lg border border-[color:var(--line)] p-4">{children}</div>;
}

function useLocalRows<T>(key: string) {
  const [rows, setRows] = useState<T[]>([]);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(stored)) setRows(stored);
    } catch {}
  }, [key]);
  function update(next: T[]) {
    setRows(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  }
  return [rows, update] as const;
}

export function Ledger({ revenue = false }: { revenue?: boolean }) {
  const [rows, update] = useLocalRows<{ name: string; category: string; amount: number }>(revenue ? "rcm-demo" : "spendox-demo");
  const categories = revenue ? ["Collected", "Outstanding", "Denied"] : ["Food", "Transport", "Housing", "Other"];
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return <div className="grid gap-5">
    <form className="grid items-end gap-3 sm:grid-cols-4" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const name = String(data.get("name")).trim();
      if (!name) return;
      update([...rows, { name, category: String(data.get("category")), amount: Number(data.get("amount")) }]);
      event.currentTarget.reset();
    }}>
      <Field label={revenue ? "Sample claim ID" : "Description"}><input className={input} name="name" maxLength={80} required /></Field>
      <Field label="Amount (BDT)"><input className={input} name="amount" type="number" min="0.01" max="1000000000" step="0.01" required /></Field>
      <Field label={revenue ? "Status" : "Category"}><select className={input} name="category">{categories.map(category => <option key={category}>{category}</option>)}</select></Field>
      <button className={button}>{revenue ? "Add claim" : "Add expense"}</button>
    </form>
    <Result><strong>Total ৳{number.format(total)}</strong><ul className="mt-2 grid gap-1 sm:grid-cols-2">
      {categories.map(category => <li key={category}>{category} · ৳{number.format(rows.filter(row => row.category === category).reduce((sum, row) => sum + row.amount, 0))}</li>)}
    </ul></Result>
    {rows.length === 0 && <p>Entries appear here after you add them.</p>}
    <ul className="grid gap-2">{rows.map((row, index) => <li key={index} className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--line)] pb-2">
      <span>{row.name} · {revenue ? <select aria-label={`Status for ${row.name}`} className="rounded bg-slate-800 px-2 text-white" value={row.category} onChange={event => update(rows.map((entry, position) => position === index ? { ...entry, category: event.target.value } : entry))}>{categories.map(category => <option key={category}>{category}</option>)}</select> : row.category} · ৳{number.format(row.amount)}</span>
      <button className="text-cyan-400" onClick={() => update(rows.filter((_, position) => position !== index))} aria-label={`Delete ${row.name}`}>Delete</button>
    </li>)}</ul>
  </div>;
}

export function Hospital() {
  const [patients, update] = useLocalRows<{ id: string; visit: string; paid: boolean; suppliesIssued?: number }>("medicore-demo");
  const stock = 20 - patients.reduce((total, patient) => total + (patient.suppliesIssued ?? 0), 0);
  return <div className="grid gap-5">
    <Result>{patients.length} sample encounters · {patients.filter(patient => patient.paid).length} bills paid · {stock} sample supplies in stock</Result>
    <form className="grid gap-3 sm:grid-cols-2 sm:items-end" onSubmit={event => {
      event.preventDefault();
      const visit = String(new FormData(event.currentTarget).get("visit"));
      update([...patients, { id: crypto.randomUUID().slice(0, 8), visit, paid: false }]);
    }}>
      <Field label="Encounter type"><select className={input} name="visit"><option>Outpatient</option><option>Follow-up</option><option>Lab visit</option></select></Field>
      <button className={button}>Register sample encounter</button>
    </form>
    <ul className="grid gap-2">{patients.map(patient => <li key={patient.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--line)] pb-2">
      <span>{patient.id} · {patient.visit} · ৳500 · {patient.suppliesIssued ?? 0} supplies issued</span>
      <button className={button} disabled={stock <= 0} aria-label={`Issue one supply for ${patient.id}`} onClick={() => update(patients.map(entry => entry.id === patient.id ? { ...entry, suppliesIssued: (entry.suppliesIssued ?? 0) + 1 } : entry))}>Issue one supply</button>
      <button className={button} disabled={patient.paid} onClick={() => update(patients.map(entry => entry.id === patient.id ? { ...entry, paid: true } : entry))}>{patient.paid ? "Paid" : "Mark paid"}</button>
    </li>)}</ul>
  </div>;
}

const quizzes = [
  { prompt: "Which unit measures energy?", choices: ["Watt", "Joule", "Volt"], correct: "Joule" },
  { prompt: "What does a photovoltaic panel generate from sunlight?", choices: ["Electricity", "Natural gas", "Steam"], correct: "Electricity" },
  { prompt: "Which process can store generated electricity for later use?", choices: ["Wind sensing", "Battery charging", "Cloud tracking"], correct: "Battery charging" },
];

export function Education() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [booking, setBooking] = useState("");
  return <div className="grid gap-6">
    <form className="grid gap-4" onSubmit={event => {
      event.preventDefault();
      setScore(quizzes.filter((quiz, index) => quiz.correct === answers[index]).length);
    }}>
      {quizzes.map((quiz, index) => <Field key={quiz.prompt} label={quiz.prompt}><select className={input} value={answers[index] ?? ""} required onChange={event => { setAnswers({ ...answers, [index]: event.target.value }); setScore(null); }}><option value="">Select an answer</option>{quiz.choices.map(choice => <option key={choice}>{choice}</option>)}</select></Field>)}
      <button className={button}>Grade quiz</button>
    </form>
    {score !== null && <Result>Score {score}/{quizzes.length}{score === quizzes.length && <p>Completion certificate earned for the Renewable Energy Basics practice quiz.</p>}</Result>}
    <div className="flex flex-wrap gap-3">{["Intro to solar systems", "Energy storage workshop"].map(event => <button key={event} className={button} onClick={() => setBooking(event)}>Reserve · {event}</button>)}</div>
    {booking && <Result>Practice reservation confirmed for {booking}.</Result>}
  </div>;
}
