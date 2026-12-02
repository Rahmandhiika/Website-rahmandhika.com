import Image from "next/image";
import type { Img } from "@/content/types";

export function MeanderCaseStudy({ comparison }: { comparison: Img }) {
  return (
    <section id="meander-quests" aria-labelledby="meander-quests-title" className="mt-14 scroll-mt-28 border-t border-ink/20 pt-8">
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h2 id="meander-quests-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            Six quests became three
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            During a team discussion, I suggested cutting the route from six quests to three. Six felt like too much for one visit. I wanted people to have time to explore the place between tasks.
          </p>
          <p className="mt-4 leading-relaxed">
            Prototype feedback echoed that concern. Our team revised the route at The Breeze BSD to three quests. The updated list uses photos of the locations so people can see what they’ll look for.
          </p>
        </div>
        <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
          <a href={comparison.src} aria-label="Open full-size Meander quest comparison" className="block rounded-xl focus-visible:outline-2 focus-visible:outline-ink">
            <Image src={comparison.src} alt={comparison.alt} width={comparison.width} height={comparison.height} sizes="(min-width: 1200px) 650px, (min-width: 1024px) 54vw, 90vw" className="h-auto w-full rounded-xl" />
          </a>
          <figcaption className="px-1 pb-1 pt-3 text-sm text-muted">{comparison.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
