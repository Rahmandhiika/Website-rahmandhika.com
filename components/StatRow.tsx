import type { Stat } from "@/content/types";

export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:gap-4">
      {stats.map((s) => (
        <li key={s.label} className="flex min-w-0 flex-col gap-1">
          <span className="text-[clamp(1.3rem,6vw,2rem)] font-bold leading-none tracking-tight">{s.value}</span>
          <span className="text-sm leading-tight text-muted">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
