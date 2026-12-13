import type { ReactNode } from "react";

export const button = "rounded-xl bg-lime-300 px-4 py-3 font-semibold text-slate-950 hover:bg-lime-200 disabled:opacity-50";
export const input = "w-full rounded-xl border border-slate-600 bg-slate-900 px-3 py-2 text-slate-100";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-1.5 text-sm font-medium">{label}{children}</label>;
}

export function Result({ children }: { children: ReactNode }) {
  return <div aria-live="polite" className="rounded-xl border border-slate-700 bg-slate-800 p-4">{children}</div>;
}
