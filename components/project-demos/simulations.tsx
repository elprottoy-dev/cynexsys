"use client";

import { useEffect, useState } from "react";
import { button, Field, input, Result } from "./workflows";

export function Soil() {
  const [moisture, setMoisture] = useState(38);
  const [temperature, setTemperature] = useState(26);
  return <div className="grid gap-4">
    <Field label={`Simulated soil moisture · ${moisture}%`}><input type="range" min="0" max="100" value={moisture} onChange={event => setMoisture(+event.target.value)} /></Field>
    <Field label={`Simulated soil temperature · ${temperature} °C`}><input type="range" min="0" max="55" value={temperature} onChange={event => setTemperature(+event.target.value)} /></Field>
    <Result>Demo moisture alert · {moisture < 30 ? "Below threshold" : moisture > 75 ? "Above threshold" : "Within range"}<br />Demo temperature alert · {temperature > 35 ? "Above threshold" : "Within range"}</Result>
  </div>;
}

export function Feeder() {
  const [seconds, setSeconds] = useState(10);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [portions, setPortions] = useState(12);
  const [log, setLog] = useState<string[]>([]);
  useEffect(() => {
    if (remaining === null || remaining === 0) return;
    const timer = window.setTimeout(() => {
      if (remaining === 1) {
        setPortions(count => Math.max(0, count - 1));
        setLog(entries => ["Scheduled portion dispensed", ...entries]);
      }
      setRemaining(remaining - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [remaining]);
  const scheduled = remaining !== null && remaining > 0;
  return <div className="grid gap-4">
    <form className="flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); if (portions > 0) setRemaining(seconds); }}>
      <Field label="Feed in (seconds)"><input className={input} type="number" min="1" max="60" required value={seconds || ""} onChange={event => setSeconds(+event.target.value)} /></Field>
      <button className={button} disabled={scheduled || portions === 0}>Schedule one portion</button>
      <button type="button" className={button} disabled={!scheduled} onClick={() => setRemaining(null)}>Cancel</button>
    </form>
    <Result>{portions} portions remaining · {scheduled ? `Dispensing in ${remaining}s` : "Feeder idle"}</Result>
    <ul>{log.map((entry, index) => <li key={index}>{entry}</li>)}</ul>
  </div>;
}

const rooms = ["Living room", "Kitchen", "Bedroom"];
export function Voice() {
  const [lights, setLights] = useState<Record<string, boolean>>({});
  const [command, setCommand] = useState("");
  const [message, setMessage] = useState("");
  function run(value: string) {
    const match = value.trim().match(/^(?:turn\s+)?(on|off)\s+(living room|kitchen|bedroom)(?:\s+lights?)?$/i);
    if (!match) {
      setMessage("Use a command such as ‘turn on kitchen lights’.");
      return;
    }
    const room = rooms.find(name => name.toLowerCase() === match[2].toLowerCase())!;
    setLights(previous => ({ ...previous, [room]: match[1].toLowerCase() === "on" }));
    setMessage(`${room} updated.`);
  }
  return <div className="grid gap-4">
    <form className="flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); run(command); }}><Field label="Room command"><input className={input} required value={command} placeholder="turn on kitchen lights" onChange={event => setCommand(event.target.value)} /></Field><button className={button}>Run command</button></form>
    <Result>{message && <p>{message}</p>}<ul className="mt-2 grid gap-2">{rooms.map(room => <li key={room} className="flex items-center justify-between gap-2"><span>{room} · {lights[room] ? "On" : "Off"}</span><button className={button} aria-pressed={!!lights[room]} onClick={() => setLights({ ...lights, [room]: !lights[room] })}>Toggle {room.toLowerCase()}</button></li>)}</ul></Result>
  </div>;
}

export function Access() {
  const [logs, setLogs] = useState<{ badge: string; granted: boolean }[]>([]);
  return <div className="grid gap-4">
    <form className="flex flex-wrap items-end gap-3" onSubmit={event => {
      event.preventDefault();
      const badge = String(new FormData(event.currentTarget).get("badge")).trim().toUpperCase();
      if (badge) setLogs([{ badge, granted: badge === "DEMO-101" }, ...logs].slice(0, 10));
    }}>
      <Field label="Simulated badge ID"><input className={input} name="badge" required maxLength={24} placeholder="DEMO-101" /></Field><button className={button}>Check access</button>
    </form>
    <Result>{logs.length === 0 ? "Try DEMO-101 for a granted entry." : <ol>{logs.map(({ badge, granted }, index) => <li key={index}>{badge} · {granted ? "Granted" : "Denied"}</li>)}</ol>}</Result>
  </div>;
}
