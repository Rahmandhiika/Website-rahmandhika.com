import type { Chips, Stat } from "@/content/types";
import { StatRow } from "./StatRow";

export function StoryCard({ story, chips, stats }: { story: string; chips: Chips; stats: Stat[] }) {
  return (
    <section aria-labelledby="project-contribution" className="reveal mt-12 grid gap-8 border-t border-ink/10 pt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:gap-14">
      <div>
        <h2 id="project-contribution" className="text-3xl font-bold tracking-tight md:text-4xl">My contribution</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed md:text-xl">{story}</p>
      </div>
      <div className="rounded-3xl border border-ink/10 bg-surface px-4 py-5 shadow-[0_8px_24px_rgba(22,24,29,0.05)] sm:px-6">
        <h2 className="mb-4 text-lg font-bold">At a glance</h2>
        {stats.length > 0 && <StatRow stats={stats} />}
        <dl className={`flex flex-col gap-2 text-sm ${stats.length > 0 ? "mt-4 border-t border-ink/15 pt-4" : ""}`}>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <dt className="min-w-16 font-bold">Timeline</dt>
            <dd>{chips.period}</dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <dt className="min-w-16 font-bold">Tools</dt>
            <dd>{chips.tools.join(", ")}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
