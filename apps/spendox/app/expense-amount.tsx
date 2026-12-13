import { useState } from "react";
import { currency, type Expense } from "./dashboard";
import { currencyChoices, plainDecimal, toBdt } from "./currencies";
import { Field, input } from "./ui";

export default function ExpenseAmount({ editing }: { editing: Expense | null }) {
  const [code, setCode] = useState(editing?.original_currency ?? "BDT");
  const [amount, setAmount] = useState(editing ? plainDecimal(editing.original_amount ?? editing.amount) : "");
  const [rate, setRate] = useState(editing?.bdt_per_unit ? plainDecimal(editing.bdt_per_unit) : "");
  const converted = toBdt(amount, rate);
  return <>
    <Field label="Currency or crypto code"><input className={input} name="currency" list="spendox-currencies"
      value={code} onChange={event => setCode(event.target.value.toUpperCase())}
      pattern="[A-Z][A-Z0-9.\\-]{1,11}" maxLength={12} required /></Field>
    <datalist id="spendox-currencies">{currencyChoices.map(option => <option key={option.code} value={option.code}>{option.label}</option>)}</datalist>
    <Field label={`Amount${code ? ` (${code})` : ""}`}><input className={input} name="amount" inputMode="decimal"
      value={amount} onChange={event => setAmount(event.target.value)} required /></Field>
    {code !== "BDT" && <Field label={`BDT per 1 ${code || "unit"}`}><input className={input} name="rate" inputMode="decimal"
      value={rate} onChange={event => setRate(event.target.value)} required /></Field>}
    {code !== "BDT" && <p className="text-sm text-slate-300" aria-live="polite">
      {converted === null ? "Enter the exchange rate used for this transaction." : `Ledger value ${currency.format(converted)}`}
    </p>}
  </>;
}
