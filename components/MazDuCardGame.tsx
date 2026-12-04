"use client";

import { useEffect, useReducer, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useMotionPaused } from "./motion";

// A tiny, fixed version of MazDu's race: beat the bot to the checkered tile, grab the die to freeze it.
const MAZE = [
  "P...#...B",
  "##.##.#.#",
  "...#..#..",
  ".#.#.##.#",
  ".#D#.....",
  ".####.##.",
  "......#..",
  "#.###.#.#",
  "..#...#..",
  ".##.#####",
  "....F....",
];
const ROWS = MAZE.length;
const COLS = MAZE[0].length;
type Pos = [number, number];
const find = (ch: string): Pos => {
  const r = MAZE.findIndex((row) => row.includes(ch));
  return [r, MAZE[r].indexOf(ch)];
};
const START = find("P");
const DIE = find("D");
const FINISH = find("F");
const same = (a: Pos, b: Pos) => a[0] === b[0] && a[1] === b[1];
const open = ([r, c]: Pos) => r >= 0 && r < ROWS && c >= 0 && c < COLS && MAZE[r][c] !== "#";
const DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] } as const;
type Dir = keyof typeof DIRS;

// Shortest route for the bot (BFS), so it never wanders.
const BOT_PATH: Pos[] = (() => {
  const start = find("B");
  const prev = new Map<string, Pos | null>([[String(start), null]]);
  const queue: Pos[] = [start];
  while (queue.length) {
    const cur = queue.shift()!;
    if (same(cur, FINISH)) break;
    for (const [dr, dc] of Object.values(DIRS)) {
      const next: Pos = [cur[0] + dr, cur[1] + dc];
      if (open(next) && !prev.has(String(next))) { prev.set(String(next), cur); queue.push(next); }
    }
  }
  const path: Pos[] = [];
  for (let p: Pos | null | undefined = FINISH; p; p = prev.get(String(p))) path.unshift(p);
  return path;
})();

const BOT_STEP_MS = 500;
const FREEZE_TICKS = 5; // 2.5 s in real time, or five bot turns when motion is off

type State = { player: Pos; bot: number; dieOnMap: boolean; hasDie: boolean; frozen: number; moves: number; phase: "ready" | "playing" | "won" | "lost" };
type Action = { type: "move"; dir: Dir; turnBased: boolean } | { type: "tick" } | { type: "freeze" } | { type: "reset" };
const initial: State = { player: START, bot: 0, dieOnMap: true, hasDie: false, frozen: 0, moves: 0, phase: "ready" };

function tick(s: State): State {
  if (s.phase !== "playing") return s;
  if (s.frozen > 0) return { ...s, frozen: s.frozen - 1 };
  const bot = s.bot + 1;
  return { ...s, bot, phase: bot >= BOT_PATH.length - 1 ? "lost" : s.phase };
}

function reducer(s: State, a: Action): State {
  if (a.type === "reset") return initial;
  if (a.type === "tick") return tick(s);
  if (a.type === "freeze") return s.hasDie && s.phase === "playing" ? { ...s, hasDie: false, frozen: FREEZE_TICKS } : s;
  if (s.phase === "won" || s.phase === "lost") return s;
  const [dr, dc] = DIRS[a.dir];
  const player: Pos = [s.player[0] + dr, s.player[1] + dc];
  if (!open(player)) return s;
  const grab = s.dieOnMap && same(player, DIE);
  let next: State = { ...s, player, moves: s.moves + 1, phase: same(player, FINISH) ? "won" : "playing",
    dieOnMap: s.dieOnMap && !grab, hasDie: s.hasDie || grab };
  // With motion off, the bot only moves on three of every four player moves instead of on a timer.
  if (a.turnBased && next.phase === "playing" && next.moves % 4 !== 0) next = tick(next);
  return next;
}

const keyDirs: Record<string, Dir> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
const pad: { dir: Dir; label: string; area: string; glyph: string }[] = [
  { dir: "up", label: "Move up", area: "col-start-2 row-start-1", glyph: "▲" },
  { dir: "left", label: "Move left", area: "col-start-1 row-start-2", glyph: "◀" },
  { dir: "right", label: "Move right", area: "col-start-3 row-start-2", glyph: "▶" },
  { dir: "down", label: "Move down", area: "col-start-2 row-start-3", glyph: "▼" },
];

export function MazDuCardGame() {
  const [s, dispatch] = useReducer(reducer, initial);
  const paused = useMotionPaused();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false), []);
  const turnBased = paused || reduced;

  useEffect(() => {
    if (turnBased || s.phase !== "playing") return;
    const id = window.setInterval(() => dispatch({ type: "tick" }), BOT_STEP_MS);
    return () => window.clearInterval(id);
  }, [turnBased, s.phase]);

  const bot = BOT_PATH[s.bot];
  const done = s.phase === "won" || s.phase === "lost";

  // Holding a D-pad direction keeps walking, like the real game; touch and mouse share this path.
  const hold = useRef<{ delay?: number; repeat?: number }>({});
  const release = () => {
    window.clearTimeout(hold.current.delay);
    window.clearInterval(hold.current.repeat);
    hold.current = {};
  };
  useEffect(() => { if (done) release(); }, [done]);
  useEffect(() => release, []);
  function press(event: PointerEvent<HTMLButtonElement>, dir: Dir) {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    release();
    dispatch({ type: "move", dir, turnBased });
    hold.current.delay = window.setTimeout(() => {
      hold.current.repeat = window.setInterval(() => dispatch({ type: "move", dir, turnBased }), 140);
    }, 260);
  }
  const status = s.phase === "won" ? "You win! The bot is still in the maze."
    : s.phase === "lost" ? "The bot reached the finish first."
    : s.frozen > 0 ? "Bot frozen! Keep going."
    : s.hasDie ? "You have a die. Press ◆ to freeze the bot."
    : s.phase === "ready" ? "Beat the bot to the checkered tile. Grab the die on the way."
    : "Race down to the checkered tile.";

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const dir = keyDirs[event.key];
    if (!dir) return;
    event.preventDefault();
    dispatch({ type: "move", dir, turnBased });
  }

  return (
    <div role="group" aria-label="MazDu playable preview. Use the arrow keys or the D-pad." tabIndex={0} onKeyDown={onKey}
      className="theme-light flex flex-1 flex-col overflow-hidden rounded-[20px] border border-ink/20 bg-[#dfe8c4] text-[#16181d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
      <div className="flex aspect-[1000/800] flex-1 items-center gap-3 p-3 sm:gap-4 sm:p-4">
        <div aria-hidden="true" data-testid="mazdu-maze" className="grid h-fit max-h-full w-[46%] shrink-0 content-center rounded-xl bg-[#0f380f] p-1.5 shadow-[inset_0_0_0_3px_#306230,0_6px_14px_rgba(15,56,15,0.25)] sm:w-[48%] sm:p-2"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {MAZE.flatMap((row, r) => [...row].map((ch, c) => {
            const here: Pos = [r, c];
            const isPlayer = same(here, s.player);
            const isBot = same(here, bot);
            return (
              <div key={`${r}-${c}`} className={`relative aspect-square ${ch === "#" ? "bg-[#0f380f]" : "bg-[#9bbc0f]"}`}
                style={ch === "F" ? { background: "repeating-conic-gradient(#0f380f 0 25%, #e0f8cf 0 50%) 0 0 / 50% 50%" } : undefined}>
                {s.dieOnMap && same(here, DIE) && <span className="absolute inset-[12%] grid place-items-center rounded-[2px] bg-[#e0f8cf] text-[0.5rem] font-black leading-none text-[#0f380f]">⚄</span>}
                {isBot && <span className={`absolute inset-[8%] rounded-[3px] ${s.frozen > 0 ? "bg-[#8fd3ff]" : "bg-[#c0392b]"}`} />}
                {isPlayer && <span className="absolute inset-[8%] rounded-[3px] border-2 border-[#0f380f] bg-[#e0f8cf]" />}
              </div>
            );
          }))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 pt-10">
          <div className="grid grid-cols-3 grid-rows-3">
            {pad.map((b) => (
              <button key={b.dir} type="button" aria-label={b.label} disabled={done}
                onPointerDown={(event) => press(event, b.dir)} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
                onContextMenu={(event) => event.preventDefault()}
                // Keyboard activation (Enter/Space) arrives as a click with detail 0; pointers already moved on pointerdown.
                onClick={(event) => { if (event.detail === 0) dispatch({ type: "move", dir: b.dir, turnBased }); }}
                className={`${b.area} grid size-11 cursor-pointer touch-none select-none [-webkit-touch-callout:none] place-items-center bg-[#16181d] text-sm text-white active:bg-[#306230] disabled:cursor-default disabled:opacity-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#9bbc0f]`}>
                {b.glyph}
              </button>
            ))}
            <span aria-hidden="true" className="col-start-2 row-start-2 bg-[#16181d]" />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex flex-col items-center">
            <button type="button" onClick={() => dispatch({ type: "freeze" })} disabled={!s.hasDie || done}
              aria-label={s.hasDie ? "Diamond: freeze the bot" : "Diamond: grab the die first"}
              className="grid size-11 cursor-pointer touch-manipulation select-none place-items-center disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16181d]">
              <span aria-hidden="true" className={`size-7 rotate-45 rounded-[3px] transition-colors ${s.hasDie && !done ? "bg-[#c0392b] ring-2 ring-[#16181d] motion-safe:animate-pulse" : "bg-[#16181d]/25"}`} />
            </button>
            <span aria-hidden="true" className="text-[11px] font-bold uppercase tracking-wide text-[#16181d]/70">Freeze</span>
            </div>
            {done && (
              <button type="button" onClick={() => dispatch({ type: "reset" })}
                className="min-h-11 cursor-pointer touch-manipulation rounded-full bg-[#16181d] px-4 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16181d]">
                Play again
              </button>
            )}
          </div>
          <p aria-hidden="true" className="flex gap-3 text-xs font-bold text-[#16181d]">
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-[2px] border-2 border-[#0f380f] bg-[#e0f8cf]" />You</span>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-[2px] bg-[#c0392b]" />Bot</span>
          </p>
        </div>
      </div>
      <p aria-live="polite" className="border-t border-[#16181d]/10 bg-[#0f380f] px-3 py-2.5 text-center text-sm font-bold text-[#e0f8cf]">{status}</p>
    </div>
  );
}
