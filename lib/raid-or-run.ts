export const roundCount = 6;

export type Move = "raid" | "run";

export function newGame() {
  return {
    supplies: [6, 6],
    scores: [0, 0],
    history: [] as { player: number; move: Move; loot: number }[],
  };
}

type Game = ReturnType<typeof newGame>;

export function canMove(game: Game, move: Move) {
  if (game.history.length >= roundCount * 2) return false;
  return move === "run" || game.supplies.every((amount) => amount > 0);
}

export function playMove(game: Game, move: Move): Game {
  if (!canMove(game, move)) return game;

  const player = game.history.length % 2;
  const opponent = 1 - player;
  const supplies = [...game.supplies];
  const scores = [...game.scores];
  const loot = move === "raid" ? Math.min(2, supplies[opponent]) : 0;
  if (move === "raid") {
    supplies[player] -= 1;
    supplies[opponent] -= loot;
    scores[player] += loot * 2;
  } else {
    supplies[player] += 2;
    scores[player] += 1;
  }

  return { supplies, scores, history: [...game.history, { player, move, loot }] };
}
