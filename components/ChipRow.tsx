import type { Chips } from "@/content/types";

const base = "rounded-full border px-3.5 py-1.5 text-sm leading-none";

export function ChipRow({ chips }: { chips: Chips }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Role, period, and tools">
      <li className={`${base} border-ink bg-ink font-bold text-cream`}>{chips.role}</li>
      <li className={`${base} border-ink/15 bg-ink/5 font-bold`}>{chips.period}</li>
      {chips.tools.map((t) => (
        <li key={t} className={`${base} border-ink/15`}>{t}</li>
      ))}
    </ul>
  );
}
