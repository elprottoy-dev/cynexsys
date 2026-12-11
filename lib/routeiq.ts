import { parseCsv } from "../cynexsys-platform/engine";

export function compareCorridors(csv: string) {
  const [header, ...rows] = parseCsv(csv.replace(/^\uFEFF/, ""));
  if (header?.map(value => value.trim()).join(",") !== "corridor,distance_km,speed_kmh,free_flow_kmh") {
    throw new Error("Use the header corridor,distance_km,speed_kmh,free_flow_kmh.");
  }
  if (!rows.length || rows.length > 5000) throw new Error("Supply 1 to 5,000 corridor records.");
  const names = new Set<string>();
  return rows.map(([corridor, distance, speed, freeFlow, ...extra], index) => {
    const name = corridor.trim();
    const values = [distance, speed, freeFlow].map(Number);
    if (extra.length || !name || name.length > 120 || names.has(name.toLowerCase()) ||
        values.some(value => !Number.isFinite(value) || value <= 0) ||
        values[0] > 1000 || values[1] > 250 || values[2] > 250) {
      throw new Error(`Invalid or duplicate corridor on data row ${index + 1}.`);
    }
    names.add(name.toLowerCase());
    const [km, observed, reference] = values;
    const minutes = 60 * km / observed;
    const referenceMinutes = 60 * km / reference;
    if (!Number.isFinite(minutes) || !Number.isFinite(referenceMinutes)) {
      throw new Error(`Speed is too low on data row ${index + 1}.`);
    }
    return { name, km, observed, minutes, delay: Math.max(0, minutes - referenceMinutes) };
  }).sort((a, b) => a.minutes - b.minutes || a.name.localeCompare(b.name));
}
