import { parseCsv } from "../cynexsys-platform/engine";

function records(csv: string, header: string): string[][] {
  const [columns, ...rows] = parseCsv(csv.replace(/^\uFEFF/, ""));
  if (columns.join(",") !== header || rows.length > 5000) {
    throw new Error(`Use the header ${header} and up to 5,000 records.`);
  }
  return rows;
}

function within(value: string, low: number, high: number) {
  if (!/^\d+(\.\d+)?$/.test(value.trim())) throw new Error("Expected a numeric value.");
  const number = Number(value);
  if (number < low || number > high) throw new Error(`Expected a value between ${low} and ${high}.`);
  return number;
}

function date(value: string) {
  const time = Date.parse(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value) {
    throw new Error("Use valid dates in YYYY-MM-DD format.");
  }
  return value;
}

export const claimHeader = "claim_id,billed_bdt,collected_bdt";
export function reconcileClaims(csv: string) {
  const ids = new Set<string>();
  return records(csv, claimHeader).map(([id, billed, collected]) => {
    if (!/^[\w-]{1,64}$/.test(id) || ids.has(id)) throw new Error("Each claim needs a unique reference using letters, digits, underscores or hyphens.");
    ids.add(id);
    const toCents = (value: string) => {
      if (!/^\d+(\.\d{1,2})?$/.test(value.trim())) throw new Error("Use BDT amounts with up to two decimal places.");
      return Math.round(within(value, 0, 1_000_000_000) * 100);
    };
    const billedCents = toCents(billed);
    const collectedCents = toCents(collected);
    if (collectedCents > billedCents) throw new Error(`Collected amount exceeds billed amount for ${id}.`);
    return { id, billed: billedCents, collected: collectedCents, outstanding: billedCents - collectedCents };
  });
}

export const soilHeader = "date,plot,moisture_pct";
export function analyzeSoil(csv: string, threshold: number) {
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) throw new Error("Choose a threshold from 0 to 100%.");
  const observations = new Map<string, { plot: string; date: string; moisture: number }>();
  const readings = new Set<string>();
  for (const [day, plot, value] of records(csv, soilHeader)) {
    date(day);
    const name = plot.trim();
    const key = JSON.stringify([name, day]);
    if (!name || name.length > 80 || readings.has(key)) throw new Error("Use unique plot and date pairs, with plot names up to 80 characters.");
    readings.add(key);
    const moisture = within(value, 0, 100);
    const previous = observations.get(name);
    if (!previous || previous.date < day) observations.set(name, { plot: name, date: day, moisture });
  }
  return [...observations.values()].map(row => ({ ...row, below: row.moisture < threshold })).sort((a, b) => a.moisture - b.moisture);
}

export const priceHeader = "date,open,close";
export function paperBacktest(csv: string, starting: number, feeBps: number) {
  if (!Number.isFinite(starting) || starting < 1 || starting > 1_000_000_000 ||
      !Number.isFinite(feeBps) || feeBps < 0 || feeBps > 1000) throw new Error("Check the starting balance and fee.");
  const prices = records(csv, priceHeader).map(([day, open, close]) => ({
    date: date(day), open: within(open, 0.0001, 1_000_000), close: within(close, 0.0001, 1_000_000),
  })).sort((a, b) => a.date.localeCompare(b.date));
  if (prices.length < 3 || prices.some((row, index) => row.date === prices[index - 1]?.date)) {
    throw new Error("Supply at least three unique daily prices.");
  }
  const fee = feeBps / 10_000;
  let balance = starting;
  let units = 0;
  let peak = starting;
  let drawdown = 0;
  const trades: { date: string; side: string; price: number }[] = [];
  for (let index = 2; index < prices.length; index++) {
    const row = prices[index];
    const rising = prices[index - 1].close > prices[index - 2].close;
    if (rising && units === 0) {
      units = balance / (row.open * (1 + fee));
      balance = 0;
      trades.push({ date: row.date, side: "Buy", price: row.open });
    } else if (!rising && units > 0) {
      balance = units * row.open * (1 - fee);
      units = 0;
      trades.push({ date: row.date, side: "Sell", price: row.open });
    }
    const equity = balance + units * row.close;
    peak = Math.max(peak, equity);
    drawdown = Math.max(drawdown, (peak - equity) / peak);
  }
  const last = prices[prices.length - 1];
  return { equity: balance + units * last.close, drawdown, trades };
}
