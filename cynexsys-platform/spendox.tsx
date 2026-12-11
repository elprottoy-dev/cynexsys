"use client";

import { createClient } from "@supabase/supabase-js";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { databaseKey, databaseUrl } from "./assistant-config";

const categories = ["Food", "Transport", "Housing", "Other"];
const currency = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });
type Expense = { id: string; description: string; amount: number; category: string; spent_on: string };
type ExpenseInsert = Omit<Expense, "id"> & { user_id: string };
type Schema = {
  public: {
    Tables: {
      spendox_expenses: {
        Row: Expense & { user_id: string };
        Insert: ExpenseInsert;
        Update: Partial<ExpenseInsert>;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: Record<never, never>;
  };
};
type Database = ReturnType<typeof createClient<Schema>>;

function Expenses({ db, userId }: { db: Database; userId: string }) {
  const [rows, setRows] = useState<Expense[]>([]);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const expenses: Expense[] = [];
      const pageSize = 500;
      for (let offset = 0; !controller.signal.aborted; offset += pageSize) {
        const { data, error } = await db.from("spendox_expenses").select("id,description,amount,category,spent_on")
          .eq("user_id", userId).order("spent_on", { ascending: false }).order("id")
          .range(offset, offset + pageSize - 1).abortSignal(controller.signal);
        if (controller.signal.aborted) return;
        if (error) {
          setMessage(error.message);
          return;
        }
        expenses.push(...data);
        if (data.length < pageSize) break;
      }
      setRows(expenses);
      setLoading(false);
    }
    void load();
    return () => controller.abort();
  }, [db, userId]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      description: String(data.get("description")).trim(),
      category: String(data.get("category")),
      amount: Number(data.get("amount")),
      spent_on: String(data.get("spent_on")),
    };
    if (!values.description) {
      setMessage("Enter an expense description.");
      return;
    }
    setBusy(true);
    setMessage("");
    const table = db.from("spendox_expenses");
    const query = editing ? table.update(values).eq("user_id", userId).eq("id", editing.id) : table.insert({ ...values, user_id: userId });
    const { data: row, error } = await query.select("id,description,amount,category,spent_on").single();
    if (error) setMessage(error.message);
    else {
      setRows(current => [...current.filter(item => item.id !== row.id), row].sort((a, b) => b.spent_on.localeCompare(a.spent_on) || a.id.localeCompare(b.id)));
      setEditing(null);
      form.reset();
    }
    setBusy(false);
  }

  async function remove(expense: Expense) {
    if (!window.confirm(`Delete "${expense.description}"?`)) return;
    setBusy(true);
    setMessage("");
    const { error } = await db.from("spendox_expenses").delete().eq("user_id", userId).eq("id", expense.id);
    if (error) setMessage(error.message);
    else {
      setRows(current => current.filter(row => row.id !== expense.id));
      if (editing?.id === expense.id) setEditing(null);
    }
    setBusy(false);
  }

  function total(category?: string) {
    return currency.format(rows.reduce((sum, row) => sum + (!category || row.category === category ? Math.round(row.amount * 100) : 0), 0) / 100);
  }

  return <div className="grid gap-5">
    {message && <Result>{message}</Result>}
    {loading && !message && <p>Loading expenses…</p>}
    {!loading && <>
      <form key={editing?.id ?? "new"} onSubmit={save} className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Description"><input className={input} name="description" maxLength={80} defaultValue={editing?.description} required /></Field>
        <Field label="Category"><select className={input} name="category" defaultValue={editing?.category}>{categories.map(category => <option key={category}>{category}</option>)}</select></Field>
        <Field label="Amount (BDT)"><input className={input} name="amount" type="number" min="0.01" max="1000000000" step="0.01" defaultValue={editing?.amount} required /></Field>
        <Field label="Date"><input className={input} name="spent_on" type="date" defaultValue={editing?.spent_on} required /></Field>
        <button className={button} disabled={busy}>{editing ? "Save changes" : "Add expense"}</button>
        {editing && <button type="button" disabled={busy} onClick={() => setEditing(null)}>Cancel edit</button>}
      </form>
      <Result><strong>Total {total()}</strong><ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {categories.map(category => <li key={category}>{category} · {total(category)}</li>)}
      </ul></Result>
      {rows.length === 0 && <p>Add an expense to start tracking your spending.</p>}
      <ul className="grid gap-2">
        {rows.map(row => <li key={row.id} className="flex flex-wrap items-center gap-4 border-b border-[color:var(--line)] pb-2">
          <span className="flex-1">{row.spent_on} · {row.description} · {row.category} · {currency.format(row.amount)}</span>
          <button className="text-cyan-400" disabled={busy} onClick={() => setEditing(row)} aria-label={`Edit ${row.description}`}>Edit</button>
          <button className="text-cyan-400" disabled={busy} onClick={() => void remove(row)} aria-label={`Delete ${row.description}`}>Delete</button>
        </li>)}
      </ul>
    </>}
  </div>;
}

export default function Spendox() {
  const db = useMemo(() => databaseKey ? createClient<Schema>(databaseUrl, databaseKey) : null, []);
  const [userId, setUserId] = useState<string | null>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!db) return;
    const { data: { subscription } } = db.auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null));
    return () => subscription.unsubscribe();
  }, [db]);

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const registering = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "register";
    setBusy(true);
    const result = registering
      ? await db.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
      : await db.auth.signInWithPassword({ email, password });
    setMessage(result.error?.message ?? (registering && !result.data.session ? "Check your email to confirm your account." : ""));
    setBusy(false);
  }

  if (!db) return <Result>SpendoX account configuration is unavailable.</Result>;
  if (userId === undefined) return <p>Loading account…</p>;
  return <div className="grid gap-5">
    {message && <Result>{message}</Result>}
    {userId ? <>
      <button className="justify-self-end text-cyan-400" onClick={async () => {
        const { error } = await db.auth.signOut();
        setMessage(error?.message ?? "");
      }}>Sign out</button>
      <Expenses key={userId} db={db} userId={userId} />
    </> : <form onSubmit={authenticate} className="grid max-w-md gap-3">
      <Field label="Email"><input className={input} type="email" name="email" autoComplete="email" required /></Field>
      <Field label="Password"><input className={input} type="password" name="password" minLength={8} required /></Field>
      <div className="flex gap-3">
        <button className={button} disabled={busy}>Sign in</button>
        <button className={button} value="register" disabled={busy}>Create account</button>
      </div>
    </form>}
  </div>;
}
