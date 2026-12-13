const currencyNames = new Intl.DisplayNames(["en"], { type: "currency", fallback: "none" });
const fiatCodes = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("currency") : [];
export const currencyChoices = [...new Set([
  "BDT", "USD", "EUR", "GBP", "JPY", "INR", "AED", "SAR", "XCG", "ZWG",
  "BTC", "ETH", "USDT", "USDC", "SOL", "XRP", "BNB", "DOGE", "ADA", ...fiatCodes,
])].map(code => ({ code, label: code === "BTC" ? "Bitcoin" : code.length === 3 ? currencyNames.of(code) ?? code : code }));

export function decimalUnits(value: string) {
  if (!/^\d{1,12}(?:\.\d{1,12})?$/.test(value)) return null;
  const [whole, fractional = ""] = value.split(".");
  const units = BigInt(whole + fractional.padEnd(12, "0"));
  return units > BigInt(0) ? units : null;
}

export function toBdt(amount: string, rate: string) {
  const source = decimalUnits(amount);
  const exchange = decimalUnits(rate);
  if (source === null || exchange === null) return null;
  const centsScale = BigInt("10000000000000000000000");
  const cents = (source * exchange + centsScale / BigInt(2)) / centsScale;
  return cents > BigInt(0) && cents <= BigInt("100000000000") ? Number(cents) / 100 : null;
}

export function plainDecimal(value: number) {
  return new Intl.NumberFormat("en", { useGrouping: false, maximumFractionDigits: 12 }).format(value);
}
