"use client";

import { useState } from "react";
import { canMove, newGame, playMove, roundCount } from "@/lib/raid-or-run";
import { button, Field, input, Result } from "./workflows";

export function Raid() {
  const [game, setGame] = useState(newGame);
  const turn = game.history.length;
  const finished = turn === roundCount * 2;
  const [first, second] = game.scores;
  const winner = first === second ? "Draw" : `Player ${first > second ? 1 : 2} wins`;

  return (
    <div className="grid gap-4">
      <div role="status">
        <Result>
          <strong>{finished ? winner : `Round ${Math.floor(turn / 2) + 1}/${roundCount} · Player ${turn % 2 + 1}'s turn`}</strong>
          <ul>{game.scores.map((score, index) => <li key={index}>Player {index + 1} · {score} points · {game.supplies[index]} supplies</li>)}</ul>
        </Result>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className={button} disabled={!canMove(game, "raid")} onClick={() => setGame((current) => playMove(current, "raid"))}>Raid · steal up to 2 supplies</button>
        <button className={button} disabled={!canMove(game, "run")} onClick={() => setGame((current) => playMove(current, "run"))}>Run · gain 2 supplies and 1 point</button>
        <button className={button} onClick={() => setGame(newGame())}>{finished ? "Play again" : "Restart match"}</button>
      </div>
      {game.history.length > 0 && (
        <section aria-label="Match history" className="grid gap-2">
          <h2 className="font-semibold">Match history</h2>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-[color:var(--muted)]">
            {game.history.map(({ player, move, loot }, index) => (
              <li key={index}>Player {player + 1}{move === "raid" ? ` raided for ${loot} supplies and ${loot * 2} points.` : " ran for 2 supplies and 1 point."}</li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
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
