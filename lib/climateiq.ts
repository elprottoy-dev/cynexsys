import { parseCsv } from "../cynexsys-platform/engine";

const day = 86_400_000;
type Observation = { time: number; temperature: number };

export function analyzeTemperatures(csv: string, horizon: number) {
  const [header, ...records] = parseCsv(csv.replace(/^\uFEFF/, ""));
  if (!header || header.length !== 2 || header[0].trim() !== "date" || header[1].trim() !== "temperature_c") {
    throw new Error("Use the header date,temperature_c.");
  }
  if (records.length < 14 || records.length > 10_000) throw new Error("Supply 14 to 10,000 daily observations.");
  if (!Number.isInteger(horizon) || horizon < 1 || horizon > 14) throw new Error("Choose a forecast horizon of 1 to 14 days.");
  const observations: Observation[] = records.map(([date, value, ...extra], index) => {
    const time = Date.parse(date);
    const temperature = Number(value);
    if (extra.length || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(time) ||
        new Date(time).toISOString().slice(0, 10) !== date || !value?.trim() ||
        !Number.isFinite(temperature) || temperature < -90 || temperature > 60) {
      throw new Error(`Invalid date or temperature on data row ${index + 1}.`);
    }
    return { time, temperature };
  }).sort((a, b) => a.time - b.time);
  for (let index = 1; index < observations.length; index++) {
    if (observations[index].time - observations[index - 1].time !== day) {
      throw new Error("Use one observation per day with no gaps or duplicate dates.");
    }
  }

  const history = observations.map(row => row.temperature);
  const heldOut = Math.min(14, Math.floor(history.length / 4));
  const training = history.slice(0, -heldOut);
  const actual = history.slice(-heldOut);
  const errors = (predict: (step: number) => number) =>
    actual.reduce((total, temperature, index) => total + Math.abs(temperature - predict(index)), 0) / heldOut;
  const trendError = errors(fitTrend(training));
  const baselineError = errors(() => training[training.length - 1]);
  const useTrend = trendError < baselineError;
  const latest = observations[observations.length - 1];
  const predict = useTrend ? fitTrend(history) : () => latest.temperature;
  return {
    count: history.length,
    heldOut,
    model: useTrend ? "Linear trend" : "Last observation",
    trendError,
    baselineError,
    forecast: Array.from({ length: horizon }, (_, index) => ({
      date: new Date(latest.time + day * (index + 1)).toISOString().slice(0, 10),
      temperature: predict(index),
    })),
  };
}

function fitTrend(values: number[]) {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const center = (values.length - 1) / 2;
  const variance = values.reduce((sum, _, index) => sum + (index - center) ** 2, 0);
  const slope = values.reduce((sum, value, index) => sum + (index - center) * (value - mean), 0) / variance;
  return (step: number) => mean + slope * (values.length + step - center);
}
