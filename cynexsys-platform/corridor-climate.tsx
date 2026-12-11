"use client";

import { useState } from "react";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { analyzeTemperatures } from "@/lib/climateiq";
import { compareCorridors } from "@/lib/routeiq";
import { download } from "./engine";

const number = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });

export default function DataWorkspace({ project }: { project: "climateiq" | "routeiq" }) {
  const [forecast, setForecast] = useState<ReturnType<typeof analyzeTemperatures>>();
  const [corridors, setCorridors] = useState<ReturnType<typeof compareCorridors>>();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const climate = project === "climateiq";
  const header = climate ? "date,temperature_c" : "corridor,distance_km,speed_kmh,free_flow_kmh";

  return <div className="grid gap-5">
    <p>Upload a CSV with the header <code className="break-all">{header}</code>.</p>
    <p>{climate ? "Use YYYY-MM-DD dates and one daily observation in °C, with no missing days. The model uses the latest observations to compare forecast errors." :
      "Enter one row per corridor. Speeds are in km/h. Compare travel times only across corridors that serve the same trip."}</p>
    <form className="grid max-w-lg gap-3" onSubmit={async event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const file = data.get("file");
      setMessage("");
      setForecast(undefined);
      setCorridors(undefined);
      if (!(file instanceof File) || file.size === 0 || file.size > 2_000_000) {
        setMessage("Choose a CSV file smaller than 2 MB.");
        return;
      }
      setBusy(true);
      try {
        const csv = await file.text();
        if (climate) setForecast(analyzeTemperatures(csv, Number(data.get("horizon"))));
        else setCorridors(compareCorridors(csv));
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Could not read the file.");
      } finally {
        setBusy(false);
      }
    }}>
      <Field label="CSV file"><input className={input} name="file" type="file" accept=".csv,text/csv" required /></Field>
      {climate && <Field label="Forecast days"><input className={input} name="horizon" type="number" min="1" max="14" defaultValue="7" required /></Field>}
      <button className={button} disabled={busy}>{climate ? "Generate forecast" : "Compare corridors"}</button>
    </form>
    {message && <Result>{message}</Result>}
    {forecast && <Result>
      <p>{forecast.count} observations · {forecast.heldOut} held out for testing · {forecast.model}</p>
      <p className="mt-2">Mean absolute error · Linear trend {number.format(forecast.trendError)} °C · Last observation {number.format(forecast.baselineError)} °C</p>
      <table className="mt-4 w-full text-left">
        <thead><tr><th>Date</th><th>Forecast (°C)</th></tr></thead>
        <tbody>{forecast.forecast.map(row => <tr key={row.date}><td>{row.date}</td><td>{number.format(row.temperature)}</td></tr>)}</tbody>
      </table>
      <button className={`mt-4 ${button}`} onClick={() => download("climateiq-forecast.csv",
        "date,temperature_c\n" + forecast.forecast.map(row => `${row.date},${row.temperature.toFixed(2)}`).join("\n"), "text/csv")}>Export forecast</button>
    </Result>}
    {corridors && <Result>
      <div className="overflow-x-auto"><table className="w-full text-left">
        <thead><tr><th>Corridor</th><th>Distance (km)</th><th>Speed (km/h)</th><th>Time (min)</th><th>Delay (min)</th></tr></thead>
        <tbody>{corridors.map(row => <tr key={row.name}>
          <td>{row.name}</td><td>{number.format(row.km)}</td><td>{number.format(row.observed)}</td>
          <td>{number.format(row.minutes)}</td><td>{number.format(row.delay)}</td>
        </tr>)}</tbody>
      </table></div>
    </Result>}
  </div>;
}
