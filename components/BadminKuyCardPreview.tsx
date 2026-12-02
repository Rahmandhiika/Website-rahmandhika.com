"use client";

import { useState } from "react";

type Team = "blue" | "red";

interface MatchState {
  blue: number;
  red: number;
  servingTeam: Team;
  bluePlayer1Right: boolean;
  redPlayer1Right: boolean;
}

const initialState: MatchState = {
  blue: 4,
  red: 4,
  servingTeam: "blue",
  bluePlayer1Right: true,
  redPlayer1Right: false,
};

function checkWinner(blue: number, red: number): Team | null {
  if (blue === 30 || (blue >= 21 && blue - red >= 2)) return "blue";
  if (red === 30 || (red >= 21 && red - blue >= 2)) return "red";
  return null;
}

function scoreRally(state: MatchState, winner: Team): MatchState {
  if (checkWinner(state.blue, state.red)) return state;
  const blue = winner === "blue" ? state.blue + 1 : state.blue;
  const red = winner === "red" ? state.red + 1 : state.red;
  const sameTeam = state.servingTeam === winner;
  return {
    blue,
    red,
    servingTeam: winner,
    bluePlayer1Right: sameTeam && winner === "blue" ? !state.bluePlayer1Right : state.bluePlayer1Right,
    redPlayer1Right: sameTeam && winner === "red" ? !state.redPlayer1Right : state.redPlayer1Right,
  };
}

function serverInfo(state: MatchState) {
  const team = state.servingTeam;
  const score = team === "blue" ? state.blue : state.red;
  const fromRight = score % 2 === 0;
  const player1Right = team === "blue" ? state.bluePlayer1Right : state.redPlayer1Right;
  return {
    team,
    teamLabel: team === "blue" ? "Team Blue" : "Team Red",
    player: fromRight === player1Right ? "Player 1" : "Player 2",
    side: fromRight ? "Right" : "Left",
  };
}

export function BadminKuyCardPreview() {
  const [match, setMatch] = useState<MatchState>(initialState);
  const winner = checkWinner(match.blue, match.red);
  const server = serverInfo(match);
  const blueActive = winner ? winner === "blue" : server.team === "blue";

  return (
    <div role="group" aria-label="BadminKuy interactive scorekeeper"
      className="flex min-w-0 flex-1 flex-col justify-between gap-3 rounded-[20px] border border-ink/15 bg-[#ffecaa] p-3 sm:p-4">
      <div className="relative flex min-w-0 flex-1 flex-col gap-2.5 rounded-[22px] border-[4px] border-[#16181d] bg-[radial-gradient(circle_at_50%_0%,#1f293d_0%,#0f1724_78%)] p-2.5 pl-4 shadow-[0_10px_22px_rgb(22_24_29/22%)] sm:p-3 sm:pl-5">
        <span aria-hidden="true" className="absolute left-1.5 top-1/2 h-9 w-1 -translate-y-1/2 rounded-full bg-white/15" />

        <div aria-live="polite" className="flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-white px-2.5 py-1.5 text-center shadow-sm">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-ink sm:text-xs">
            <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${blueActive ? "bg-[#1668e3]" : "bg-[#dc2626]"}`} />
            <span>{winner ? `${winner === "blue" ? "Team Blue" : "Team Red"} Wins!` : `${server.teamLabel} · ${server.player}`}</span>
          </div>
          <span key={winner ? `win-${winner}` : `${server.team}-${server.side}-${server.player}`}
            className={`badminkuy-pop rounded-lg px-2 py-0.5 text-[11px] font-extrabold whitespace-nowrap sm:text-xs ${blueActive
              ? "bg-[#e8f0ff] text-[#0c4cb5]"
              : "bg-[#feecec] text-[#991212]"}`}>
            {winner ? "👑 Match Point Won" : server.side === "Right" ? "Serve from Right →" : "← Serve from Left"}
          </span>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2.5 sm:gap-3">
          <button type="button" disabled={winner !== null} onClick={() => setMatch((s) => scoreRally(s, "blue"))}
            className={`group/btn relative flex min-h-11 flex-col items-center justify-center gap-2.5 rounded-2xl border-b-[5px] border-[#0c4cb5] bg-[#1668e3] px-2 py-3 text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${winner === null ? "cursor-pointer active:translate-y-0.5 active:border-b-[3px]" : winner === "blue" ? "badminkuy-win-card ring-2 ring-[#f5d56b]" : "opacity-60"}`}>
            {winner === "blue" && (
              <span aria-hidden="true" className="badminkuy-win-crown pointer-events-none absolute -top-3.5 text-xl drop-shadow">👑</span>
            )}
            <span key={`blue-${match.blue}`} className="badminkuy-pop font-display text-4xl font-black leading-none tabular-nums sm:text-5xl">
              {match.blue}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-[#0c4cb5] shadow-sm">
              <span aria-hidden="true">🤙</span>
              <span>+1 Blue</span>
            </span>
          </button>

          <button type="button" disabled={winner !== null} onClick={() => setMatch((s) => scoreRally(s, "red"))}
            className={`group/btn relative flex min-h-11 flex-col items-center justify-center gap-2.5 rounded-2xl border-b-[5px] border-[#991212] bg-[#dc2626] px-2 py-3 text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${winner === null ? "cursor-pointer active:translate-y-0.5 active:border-b-[3px]" : winner === "red" ? "badminkuy-win-card ring-2 ring-[#f5d56b]" : "opacity-60"}`}>
            {winner === "red" && (
              <span aria-hidden="true" className="badminkuy-win-crown pointer-events-none absolute -top-3.5 text-xl drop-shadow">👑</span>
            )}
            <span key={`red-${match.red}`} className="badminkuy-pop font-display text-4xl font-black leading-none tabular-nums sm:text-5xl">
              {match.red}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-[#991212] shadow-sm">
              <span aria-hidden="true">✌️</span>
              <span>+1 Red</span>
            </span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-0.5">
        <p className="text-xs font-bold leading-snug text-ink sm:text-sm">
          {winner ? `${winner === "blue" ? "Team Blue" : "Team Red"} wins! Tap Reset to replay.` : "Tap the team that won the rally."}
        </p>
        <button type="button" onClick={() => setMatch(initialState)}
          className={`min-h-11 shrink-0 cursor-pointer rounded-full border border-ink/25 px-3.5 text-xs font-bold text-ink transition active:translate-y-px focus-visible:outline-2 focus-visible:outline-ink ${winner ? "bg-yellow hover:bg-white" : "bg-white hover:bg-cream"}`}>
          Reset
        </button>
      </div>
    </div>
  );
}
