"use client";

import { createClient } from "@supabase/supabase-js";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { button, Field, input, Result } from "./ui";
import ExpenseAmount from "./expense-amount";
import { plainDecimal, toBdt } from "./currencies";
import Dashboard, { categories, currency, type Expense } from "./dashboard";
const databaseUrl = "https://islsrehzhdzziqqqnzsd.supabase.co";
const databaseKey = "sb_publishable_l2S-4JmfJG40baX7Xj1Xaw_bFE20iFS";

const expenseColumns = "id,description,amount,category,spent_on,original_currency,original_amount,bdt_per_unit";
const csvText = (value: string) => {
  const safeValue = /^[\s\u0000-\u001f]*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safeValue.replaceAll('"', '""') + '"';
};

type ExpenseInsert = Omit<Expense, "id" | "original_amount" | "bdt_per_unit"> & {
  user_id: string; original_amount: string | null; bdt_per_unit: string | null;
};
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
  const [loadFailed, setLoadFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [month, setMonth] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const expenses: Expense[] = [];
      const pageSize = 500;
      let cursor: Expense | undefined;
      while (!controller.signal.aborted) {
        let query = db.from("spendox_expenses").select(expenseColumns)
          .eq("user_id", userId).order("spent_on", { ascending: false }).order("id").limit(pageSize);
        if (cursor) {
          query = query.or(`spent_on.lt.${cursor.spent_on},and(spent_on.eq.${cursor.spent_on},id.gt.${cursor.id})`);
        }
        const { data, error } = await query.abortSignal(controller.signal);
        if (controller.signal.aborted) return;
        if (error) {
          setLoadFailed(true);
          setMessage("Could not load your expenses. Try refreshing the ledger.");
          setLoading(false);
          return;
        }
        if (!data.length) break;
        expenses.push(...data);
        cursor = data[data.length - 1];
      }
      if (controller.signal.aborted) return;
      setRows(expenses);
      setLoading(false);
    }
    void load();
    return () => controller.abort();
  }, [db, userId, revision]);

  function refresh() {
    setLoading(true);
    setLoadFailed(false);
    setMessage("");
    setRevision(value => value + 1);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const amountInput = String(data.get("amount") ?? "").trim().replace(",", ".");
    const code = String(data.get("currency") ?? "").trim().toUpperCase();
    const rate = String(data.get("rate") ?? "").trim().replace(",", ".");
    const amount = code === "BDT" && !/^\d+(?:\.\d{1,2})?$/.test(amountInput)
      ? null : toBdt(amountInput, code === "BDT" ? "1" : rate);
    if (amount === null || !/^[A-Z][A-Z0-9.-]{1,11}$/.test(code)) {
      setMessage("Enter a valid currency and amount. For foreign currencies or crypto, enter a BDT exchange rate. The ledger value must be at least ৳0.01 and at most ৳1 billion.");
      return;
    }
    const values = {
      description: String(data.get("description")).trim(),
      category: String(data.get("category")),
      amount,
      original_currency: code === "BDT" ? null : code,
      original_amount: code === "BDT" ? null : amountInput,
      bdt_per_unit: code === "BDT" ? null : rate,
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
    const { data: row, error } = await query.select(expenseColumns).single();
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

  const visibleRows = rows.filter(row =>
    (!month || row.spent_on.slice(0, 7) === month) && (!category || row.category === category),
  );

  function downloadReport() {
    const lines = [
      "Date,Description,Category,Original currency,Original amount,BDT per unit,Amount (BDT)",
      ...visibleRows.map(row =>
        [row.spent_on, csvText(row.description), csvText(row.category), row.original_currency ?? "BDT",
          plainDecimal(row.original_amount ?? row.amount), plainDecimal(row.bdt_per_unit ?? 1), row.amount.toFixed(2)].join(",")),
    ];
    const url = URL.createObjectURL(new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = month ? `spendox-${month}.csv` : "spendox-expenses.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className="grid gap-5">
    {message && <Result>{message}</Result>}
    {loading && <p role="status">Loading expenses…</p>}
    {!loading && <button type="button" className="secondary justify-self-end" disabled={busy} onClick={refresh}>
      {loadFailed ? "Retry loading expenses" : "Refresh ledger"}
    </button>}
    {!loading && !loadFailed && <>
      <div className="panel grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-4 print-hidden">
        <Field label="Reporting month"><select className={input} value={month} onChange={event => setMonth(event.target.value)}>
          <option value="">All months</option>
          {[...new Set(rows.map(row => row.spent_on.slice(0, 7)))].map(value => <option key={value}>{value}</option>)}
          {month && !rows.some(row => row.spent_on.startsWith(month)) && <option>{month}</option>}
        </select></Field>
        <Field label="Reporting category"><select className={input} value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(option => <option key={option}>{option}</option>)}
        </select></Field>
        <button type="button" className={button} disabled={!visibleRows.length || busy} onClick={downloadReport}>Download CSV</button>
        <button type="button" className="secondary" disabled={!month || busy} onClick={() => window.print()}>Print monthly report / Save PDF</button>
        {(month || category) && <button type="button" className="justify-self-start underline" onClick={() => {
          setMonth("");
          setCategory("");
        }}>Clear report filters</button>}
      </div>
      <div className="print-only">
        <p>SpendoX · Monthly expense report</p>
        <h1>{month}</h1>
        <p>{category || "All categories"} · Reporting currency BDT</p>
      </div>
      <Dashboard rows={visibleRows} month={month} />
      <section className="panel print-hidden"><h2>{editing ? "Edit expense" : "Add expense"}</h2>
      <form key={editing?.id ?? "new"} onSubmit={save} className="mt-4 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Description"><input className={input} name="description" maxLength={80} defaultValue={editing?.description} required /></Field>
        <Field label="Category"><select className={input} name="category" defaultValue={editing?.category}>{categories.map(category => <option key={category}>{category}</option>)}</select></Field>
        <ExpenseAmount editing={editing} />
        <Field label="Date"><input className={input} name="spent_on" type="date" defaultValue={editing?.spent_on} required /></Field>
        <button className={button} disabled={busy}>{editing ? "Save changes" : "Add expense"}</button>
        {editing && <button type="button" disabled={busy} onClick={() => setEditing(null)}>Cancel edit</button>}
      </form>
      </section>
      <section className="panel grid gap-4"><h2>Transactions</h2>
      {visibleRows.length === 0 && <p>{rows.length ? "No expenses match these filters." : "Add an expense to start tracking your spending."}</p>}
      <ul className="grid gap-2">
        {visibleRows.map(row => <li key={row.id} className="flex flex-wrap items-center gap-4 border-b border-[color:var(--line)] pb-2">
          <div className="min-w-0 flex-1"><strong className="block break-words">{row.description}</strong>
            <span className="block text-sm text-slate-400">{row.spent_on} · {row.category}</span>
            {row.original_currency && <span className="block text-sm text-slate-300">
              {plainDecimal(row.original_amount ?? 0)} {row.original_currency} at {plainDecimal(row.bdt_per_unit ?? 0)} BDT per unit
            </span>}</div>
          <strong className="tabular-nums">{currency.format(row.amount)}</strong>
          <button className="text-cyan-400" disabled={busy} onClick={() => setEditing(row)} aria-label={`Edit ${row.description}`}>Edit</button>
          <button className="text-cyan-400" disabled={busy} onClick={() => void remove(row)} aria-label={`Delete ${row.description}`}>Delete</button>
        </li>)}
      </ul>
      </section>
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
    const action = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const emailRedirectTo = "https://cynexsys-spendox.vercel.app";
    if (action === "resend") {
      const emailInput = event.currentTarget.elements.namedItem("email");
      if (!(emailInput instanceof HTMLInputElement) || !emailInput.reportValidity()) return;
      setBusy(true);
      const { error } = await db.auth.resend({ type: "signup", email, options: { emailRedirectTo } });
      setMessage(error?.message ?? "If this account still needs confirmation, check your inbox for a new link.");
      setBusy(false);
      return;
    }
    const registering = action === "register";
    setBusy(true);
    const result = registering
      ? await db.auth.signUp({ email, password, options: { emailRedirectTo } })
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
    </> : <form onSubmit={authenticate} className="panel mx-auto grid w-full max-w-md gap-4">
      <h2>SpendoX account</h2>
      <Field label="Email"><input className={input} type="email" name="email" autoComplete="email" required /></Field>
      <Field label="Password"><input className={input} type="password" name="password" minLength={8} required /></Field>
      <div className="flex flex-wrap gap-3">
        <button className={button} disabled={busy}>Sign in</button>
        <button className={button} value="register" disabled={busy}>Create account</button>
        <button className="secondary" value="resend" formNoValidate disabled={busy}>Resend confirmation email</button>
      </div>
    </form>}
  </div>;
}
