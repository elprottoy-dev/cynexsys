"use client";

import { useState } from "react";
import { button, Field, input, Result } from "./workflows";

export function Raid() {
  const [game, setGame] = useState({ turn: 0, supplies: [6, 6], scores: [0, 0] });
  const player = game.turn % 2;
  const opponent = 1 - player;
  const finished = game.turn === 12;
  function move(raid: boolean) {
    const supplies = [...game.supplies];
    const scores = [...game.scores];
    if (raid) {
      const loot = Math.min(2, supplies[opponent]);
      supplies[player] -= 1;
      supplies[opponent] -= loot;
      scores[player] += loot * 2;
    } else {
      supplies[player] += 2;
      scores[player] += 1;
    }
    setGame({ turn: game.turn + 1, supplies, scores });
  }
  const winner = game.scores[0] === game.scores[1] ? "Draw" : `Player ${game.scores[0] > game.scores[1] ? 1 : 2} wins`;
  return <div className="grid gap-4">
    <Result><strong>{finished ? winner : `Round ${Math.floor(game.turn / 2) + 1}/6 · Player ${player + 1}`}</strong>
      <ul>{game.scores.map((score, index) => <li key={index}>Player {index + 1} · {score} points · {game.supplies[index]} supplies</li>)}</ul>
    </Result>
    <div className="flex flex-wrap gap-2">
      <button className={button} disabled={finished || game.supplies[player] === 0 || game.supplies[opponent] === 0} onClick={() => move(true)}>Raid · steal up to 2 supplies</button>
      <button className={button} disabled={finished} onClick={() => move(false)}>Run · gain 2 supplies and 1 point</button>
      <button className={button} onClick={() => setGame({ turn: 0, supplies: [6, 6], scores: [0, 0] })}>New game</button>
    </div>
  </div>;
}

const shapes = { Cube: "■", Sphere: "●", Pyramid: "▲" };
export function Spatial() {
  const [shape, setShape] = useState<keyof typeof shapes>("Cube");
  const [scale, setScale] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [color, setColor] = useState("#67e8f9");
  return <div className="grid gap-4 sm:grid-cols-2">
    <div className="grid gap-3">
      <Field label="Object"><select className={input} value={shape} onChange={event => setShape(event.target.value as keyof typeof shapes)}>{Object.keys(shapes).map(item => <option key={item}>{item}</option>)}</select></Field>
      <Field label={`Scale · ${scale}%`}><input type="range" min="40" max="150" value={scale} onChange={event => setScale(+event.target.value)} /></Field>
      <Field label={`Rotation · ${rotation}°`}><input type="range" min="0" max="360" value={rotation} onChange={event => setRotation(+event.target.value)} /></Field>
      <Field label="Object color"><input type="color" value={color} onChange={event => setColor(event.target.value)} /></Field>
    </div>
    <div className="grid min-h-56 place-items-center overflow-hidden rounded-xl bg-slate-900" role="img" aria-label={`${shape}, rotated ${rotation} degrees at ${scale}% scale`}>
      <span aria-hidden="true" className="text-7xl" style={{ transform: `rotate(${rotation}deg) scale(${scale / 100})`, color }}>{shapes[shape]}</span>
    </div>
  </div>;
}
