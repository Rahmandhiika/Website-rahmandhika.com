import type { ReactNode } from "react";

// Shared building blocks for every case study. Project chats compose these in their
// <Project>CaseStudy.tsx; the order and labels follow docs/CASE-STUDY-GUIDE.md.
const parts = {
  problem: "Problem & context",
  approach: "Approach",
  solution: "Solution & rationale",
  validation: "Validation & reflection",
} as const;

export type CasePart = keyof typeof parts;

export function CaseSection({ part, title, children }: { part: CasePart; title: string; children: ReactNode }) {
  const number = Object.keys(parts).indexOf(part) + 1;
  return (
    <section id={part} aria-labelledby={`${part}-title`} className="reveal mt-16 scroll-mt-28 border-t border-ink/10 pt-10">
      <p className="text-sm font-bold uppercase tracking-wide text-blue-ink">
        {String(number).padStart(2, "0")} · {parts[part]}
      </p>
      <h2 id={`${part}-title`} className="mt-2 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <div className="mt-6 flex flex-col gap-6 text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export function Facts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-4 rounded-3xl border border-ink/10 bg-surface p-5 text-base sm:grid-cols-2 md:p-6">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-sm font-bold text-muted">{item.label}</dt>
          <dd className="mt-1">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Decision({ title, chose, alternatives, why, tradeoff, children }: {
  title: string;
  chose: ReactNode;
  alternatives: ReactNode;
  why: ReactNode;
  tradeoff: ReactNode;
  /** Optional screen or artifact that supports the decision. */
  children?: ReactNode;
}) {
  const rows = [
    { label: "What I chose", value: chose },
    { label: "Alternatives", value: alternatives },
    { label: "Why", value: why },
    { label: "Trade-off", value: tradeoff },
  ];
  return (
    <article className="grid items-start gap-6 rounded-3xl border border-ink/10 bg-surface p-5 md:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
        <dl className="mt-4 flex flex-col gap-4 text-base">
          {rows.map((row) => (
            <div key={row.label}>
              <dt className="text-sm font-bold text-muted">{row.label}</dt>
              <dd className="mt-1">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {children && <div className="min-w-0">{children}</div>}
    </article>
  );
}

export function Evidence({ proven, assumed }: { proven: ReactNode[]; assumed: ReactNode[] }) {
  const columns = [
    { label: "What we know", hint: "Backed by testing, feedback or release data", items: proven },
    { label: "Still assumptions", hint: "Not yet proven", items: assumed },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {columns.filter((column) => column.items.length > 0).map((column) => (
        <div key={column.label} className="rounded-3xl border border-ink/10 bg-surface p-5 md:p-6">
          <h3 className="text-xl font-bold tracking-tight">{column.label}</h3>
          <p className="text-sm text-muted">{column.hint}</p>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-base">
            {column.items.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
