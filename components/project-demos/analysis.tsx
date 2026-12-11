"use client";

import { useState } from "react";
import { button, Field, input, Result } from "./workflows";

function series(value: string) {
  const entries = value.split(",").map(entry => entry.trim());
  return entries.length >= 3 && entries.length <= 100 && entries.every(entry => entry && Number.isFinite(Number(entry))) ? entries.map(Number) : null;
}

export function Forecast() {
  const [history, setHistory] = useState("25, 26, 25, 27, 28, 29");
  const [forecast, setForecast] = useState<number[] | null>(null);
  const [error, setError] = useState(false);
  return <div className="grid gap-4">
    <form className="grid gap-3" onSubmit={event => {
      event.preventDefault();
      const values = series(history);
      setError(!values || values.some(value => value < -90 || value > 60));
      if (!values || values.some(value => value < -90 || value > 60)) { setForecast(null); return; }
      const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
      const midpoint = (values.length - 1) / 2;
      const slope = values.reduce((sum, value, index) => sum + (index - midpoint) * (value - mean), 0) /
        values.reduce((sum, _, index) => sum + (index - midpoint) ** 2, 0);
      setForecast([0, 1, 2].map(day => mean + slope * (values.length + day - midpoint)));
    }}>
      <Field label="Daily temperatures in °C, oldest first, separated by commas"><input className={input} value={history} onChange={event => setHistory(event.target.value)} required /></Field>
      <button className={button}>Fit trend and forecast</button>
    </form>
    {error && <Result>Enter 3 to 100 numeric temperatures between −90 and 60 °C.</Result>}
    {forecast && <Result><ol>{forecast.map((value, index) => <li key={index}>Day {index + 1} · {value.toFixed(1)} °C</li>)}</ol></Result>}
  </div>;
}

export function Backtest() {
  const [prices, setPrices] = useState("100, 104, 101, 110, 108, 114, 109");
  const [result, setResult] = useState<{ equity: number; trades: string[] } | null>(null);
  const [error, setError] = useState(false);
  return <div className="grid gap-4">
    <form className="grid gap-3" onSubmit={event => {
      event.preventDefault();
      const values = series(prices);
      const valid = values && values.every(value => value >= 0.01 && value <= 1_000_000);
      setError(!valid);
      if (!valid || !values) { setResult(null); return; }
      let cash = 1000;
      let units = 0;
      const trades: string[] = [];
      for (let index = 2; index < values.length; index++) {
        const rising = values[index - 1] > values[index - 2];
        if (rising && cash > 0) {
          units = cash / values[index];
          cash = 0;
          trades.push(`Day ${index + 1} · Buy at ${values[index]}`);
        } else if (!rising && units > 0) {
          cash = units * values[index];
          units = 0;
          trades.push(`Day ${index + 1} · Sell at ${values[index]}`);
        }
      }
      setResult({ equity: cash + units * values[values.length - 1], trades });
    }}>
      <Field label="Synthetic closing prices, oldest first, separated by commas"><input className={input} required value={prices} onChange={event => setPrices(event.target.value)} /></Field>
      <button className={button}>Run paper backtest</button>
    </form>
    {error && <Result>Enter 3 to 100 prices between 0.01 and 1,000,000.</Result>}
    {result && <Result><p>Starting balance 1,000 · Ending value {result.equity.toFixed(2)} · Return {((result.equity / 1000 - 1) * 100).toFixed(2)}%</p><ul>{result.trades.map(trade => <li key={trade}>{trade}</li>)}</ul></Result>}
  </div>;
}

const corridors = [
  { name: "Airport Road", distance: 9, speed: 24 },
  { name: "Eastern Bypass", distance: 13, speed: 42 },
  { name: "Central Link", distance: 7, speed: 15 },
];

export function Traffic() {
  const [speeds, setSpeeds] = useState(corridors.map(corridor => corridor.speed));
  const routes = corridors.map((corridor, index) => ({ ...corridor, minutes: 60 * corridor.distance / speeds[index] })).sort((a, b) => a.minutes - b.minutes);
  return <div className="grid gap-4">
    {corridors.map((corridor, index) => <Field key={corridor.name} label={`${corridor.name} · ${speeds[index]} km/h`}><input type="range" min="5" max="80" value={speeds[index]} onChange={event => setSpeeds(speeds.map((speed, position) => index === position ? +event.target.value : speed))} /></Field>)}
    <Result><strong>Fastest simulated corridor · {routes[0].name}</strong><ol className="mt-2">{routes.map(route => <li key={route.name}>{route.name} · {route.distance} km · {route.minutes.toFixed(1)} min</li>)}</ol></Result>
  </div>;
}

export function Screening() {
  const [document, setDocument] = useState("Sample résumé\nExperience with Excel, SQL and data visualization.");
  const [criteria, setCriteria] = useState("SQL, Python, Excel");
  const [results, setResults] = useState<{ term: string; matched: boolean }[]>([]);
  return <div className="grid gap-4">
    <form className="grid gap-3" onSubmit={event => {
      event.preventDefault();
      const words = new Set(document.toLowerCase().match(/[\p{L}\p{N}]+/gu));
      setResults([...new Set(criteria.split(",").map(term => term.trim().toLowerCase()).filter(Boolean))].map(term => {
        const tokens = term.match(/[\p{L}\p{N}]+/gu);
        return { term, matched: !!tokens?.every(word => words.has(word)) };
      }));
    }}>
      <Field label="Sample document text"><textarea rows={5} value={document} className={input} required maxLength={10000} onChange={event => setDocument(event.target.value)} /></Field>
      <Field label="Skills to find, separated by commas"><input value={criteria} className={input} required maxLength={250} onChange={event => setCriteria(event.target.value)} /></Field>
      <button className={button}>Check text</button>
    </form>
    {results.length > 0 && <Result><ul>{results.map(result => <li key={result.term}>{result.term} · {result.matched ? "Matched" : "Missing"}</li>)}</ul></Result>}
  </div>;
}
