"use client";

import { createClient } from "@supabase/supabase-js";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { databaseKey, databaseUrl } from "./assistant-config";

const sections = {
  patients: { title: "Patients", label: "Patient reference", field: "reference", roles: ["reception"], write: ["reception"] },
  encounters: { title: "Encounters", label: "Patient reference", field: "patient_reference", roles: ["clinician"], write: ["clinician"] },
  bills: { title: "Billing", label: "Bill reference", field: "reference", roles: ["billing"], write: ["billing"] },
  stock: { title: "Inventory", label: "Item", field: "item", roles: ["inventory"], write: ["inventory"] },
} as const;

type Section = keyof typeof sections;
type Membership = { clinic_id: string; role: string };
type RecordRow = { id?: string; reference?: string; patient_reference?: string; service?: string; item?: string; quantity?: number; amount_bdt?: number; paid?: boolean };

const input = "rounded-lg border border-[color:var(--line)] bg-[color:var(--panel)] p-3";
const button = "rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50";

export function MediCore() {
  const db = useMemo(() => databaseKey ? createClient(databaseUrl, databaseKey) : null, []);
  const [user, setUser] = useState("");
  const [ready, setReady] = useState(false);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [clinics, setClinics] = useState<Record<string, string>>({});
  const [clinicId, setClinicId] = useState("");
  const [selection, setSelection] = useState<Section>("patients");
  const [rows, setRows] = useState<RecordRow[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);

  const role = memberships.find((membership) => membership.clinic_id === clinicId)?.role;
  const allowed = (Object.keys(sections) as Section[]).filter((key) =>
    role === "administrator" || (key === "patients" && role === "clinician") ||
    sections[key].roles.some((value) => value === role));
  const section = allowed.includes(selection) ? selection : allowed[0];
  const config = section ? sections[section] : null;
  const canWrite = role === "administrator" || config?.write.some((value) => value === role);

  useEffect(() => {
    if (!db) return;
    const { data: { subscription } } = db.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        setRows([]);
        setMemberships([]);
        setClinicId("");
        setClinics({});
      }
      setUser(session?.user.id ?? "");
      setReady(true);
    });
    return () => subscription.unsubscribe();
  }, [db]);

  useEffect(() => {
    if (!db || !user) return;
    let active = true;
    void Promise.all([
      db.from("medicore_staff").select("clinic_id,role").eq("user_id", user),
      db.from("medicore_clinics").select("id,name"),
    ]).then(([staff, names]) => {
      if (!active) return;
      if (staff.error || names.error) {
        setMessage("Unable to load clinic access.");
        return;
      }
      setMemberships(staff.data);
      setClinics(Object.fromEntries(names.data.map(({ id, name }) => [id, name])));
      setClinicId(staff.data[0]?.clinic_id ?? "");
    });
    return () => { active = false; };
  }, [db, user]);

  useEffect(() => {
    if (!db || !user || !clinicId || !section) return;
    let active = true;
    void db.from(`medicore_${section}`).select("*").eq("clinic_id", clinicId).limit(100).then(({ data, error }) => {
      if (!active) return;
      setRows(data ?? []);
      if (error) setMessage("Unable to load records.");
    });
    return () => { active = false; };
  }, [db, user, clinicId, section, revision]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    const { error } = await db.auth.signInWithPassword({
      email: String(data.get("email")).trim(), password: String(data.get("password")),
    });
    setMessage(error ? "Sign-in failed. Check your clinic account credentials." : "");
    setBusy(false);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db || !section || !config || !canWrite) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const reference = String(data.get("reference")).trim();
    if (!reference || (section !== "stock" && !/^TEST-[A-Z0-9-]{1,24}$/.test(reference))) {
      setMessage("Use a test reference such as TEST-001.");
      return;
    }
    const record: Record<string, string | number> = { clinic_id: clinicId, [config.field]: reference };
    if (section === "encounters") record.service = String(data.get("service")).trim();
    if (section === "bills") record.amount_bdt = Number(data.get("quantity"));
    if (section === "stock") record.quantity = Number(data.get("quantity"));
    setBusy(true);
    const table = db.from(`medicore_${section}`);
    const { error } = await (section === "stock" ? table.upsert(record, { onConflict: "clinic_id,item" }) : table.insert(record));
    setMessage(error ? "Unable to save. Check the reference and your clinic permissions." : "Saved.");
    if (!error) { form.reset(); setRevision((value) => value + 1); }
    setBusy(false);
  }

  async function settle(id: string) {
    if (!db || section !== "bills" || !canWrite) return;
    setBusy(true);
    const { data, error } = await db.from("medicore_bills").update({ paid: true })
      .eq("clinic_id", clinicId).eq("id", id).eq("paid", false).select("id").maybeSingle();
    setMessage(error || !data ? "Payment status could not be updated." : "Payment recorded.");
    setRevision((value) => value + 1);
    setBusy(false);
  }

  if (!db) return <p>Clinic sign-in is unavailable because the workspace database has not been configured.</p>;
  if (!ready) return <p>Loading clinic sign-in…</p>;

  return (
    <div className="space-y-5">
      {message && <p role="status">{message}</p>}
      {!user ? (
        <form className="grid max-w-md gap-3" onSubmit={signIn}>
          <label className="grid gap-1">Clinic email<input className={input} type="email" name="email" autoComplete="username" required /></label>
          <label className="grid gap-1">Password<input className={input} type="password" name="password" autoComplete="current-password" required /></label>
          <button className={button} disabled={busy}>Sign in</button>
        </form>
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-4">
            {memberships.length > 0 && <label className="grid gap-1">Clinic<select className={input} value={clinicId} onChange={(event) => { setRows([]); setMessage(""); setClinicId(event.target.value); }}>{
              memberships.map((membership) => <option key={membership.clinic_id} value={membership.clinic_id}>{clinics[membership.clinic_id] ?? "Clinic"} · {membership.role}</option>)
            }</select></label>}
            <button className={button} onClick={async () => {
              const { error } = await db.auth.signOut();
              if (error) { setMessage("Unable to sign out. Try again."); return; }
              setRows([]); setClinicId(""); setMemberships([]); setClinics({}); setMessage("");
            }}>Sign out</button>
          </div>
          {!config && <p>Your account needs a clinic membership to open this workspace.</p>}
          {config && (
            <>
              <nav aria-label="Clinic modules" className="flex flex-wrap gap-2">
                {allowed.map((key) => <button key={key} type="button" className={input} aria-pressed={section === key} onClick={() => { if (section !== key) setRows([]); setMessage(""); setSelection(key); }}>{sections[key].title}</button>)}
              </nav>
              <h2 className="text-xl font-semibold">{config.title}</h2>
              {canWrite && <form key={section} onSubmit={save} className="flex flex-wrap items-end gap-3">
                <label className="grid gap-1">{config.label}<input className={input} name="reference" required maxLength={section === "stock" ? 80 : 29} placeholder={section === "stock" ? undefined : "TEST-001"} /></label>
                {section === "encounters" && <label className="grid gap-1">Service<select className={input} name="service"><option>Outpatient</option><option>Follow-up</option><option>Lab visit</option></select></label>}
                {(section === "stock" || section === "bills") && <label className="grid gap-1">{section === "bills" ? "Amount (BDT)" : "Quantity"}<input className={input} name="quantity" type="number" min={0} max={1000000} step={1} required /></label>}
                <button className={button} disabled={busy}>Save</button>
              </form>}
              {rows.length ? <ul className="divide-y divide-slate-500/30">
                {rows.map((row) => <li key={row.id ?? row.reference ?? row.item} className="flex flex-wrap items-center gap-3 py-3">
                  <span>{row.reference ?? row.patient_reference ?? row.item}</span>
                  {row.service && <span>{row.service}</span>}
                  {row.quantity != null && <span>{row.quantity} in stock</span>}
                  {row.amount_bdt != null && <span>৳{row.amount_bdt.toLocaleString()} · {row.paid ? "Paid" : "Unpaid"}</span>}
                  {section === "bills" && row.id && !row.paid && canWrite && <button className={button} disabled={busy} onClick={() => void settle(row.id!)}>Record payment</button>}
                </li>)}
              </ul> : <p>No records to display.</p>}
            </>
          )}
        </>
      )}
    </div>
  );
}
