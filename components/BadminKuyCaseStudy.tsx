import Image from "next/image";
import type { Img } from "@/content/types";

const serveExamples = [
  { score: 1, side: "left", label: "Kiri" },
  { score: 2, side: "right", label: "Kanan" },
];

export function BadminKuyCaseStudy({ comparison }: { comparison: Img }) {
  return (
    <div className="mt-14 space-y-12 sm:space-y-16">
      <section aria-labelledby="badminkuy-team-title" className="grid items-start gap-7 border-t border-ink/20 pt-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <h2 id="badminkuy-team-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            From two iPhones to one
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            I worked as project manager and designer during the team challenge. In concept testing, players questioned whether setting up two iPhones was worth the effort. Our team switched to a single iPhone that records points when players show a hand sign.
          </p>
        </div>
        <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
          <a href={comparison.src} aria-label="Open full-size BadminKuy concept comparison" className="block rounded-xl focus-visible:outline-2 focus-visible:outline-ink">
            <Image src={comparison.src} alt={comparison.alt} width={comparison.width} height={comparison.height} sizes="(min-width: 1024px) 54vw, 90vw" className="h-auto w-full rounded-xl" />
          </a>
          <figcaption className="px-1 pb-1 pt-3 text-sm text-muted">{comparison.caption}</figcaption>
        </figure>
      </section>
      <section id="badminkuy-serve" aria-labelledby="badminkuy-serve-title" className="scroll-mt-28 border-t border-ink/20 pt-8">
        <h2 id="badminkuy-serve-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
          Who serves next?
        </h2>
        <div className="mt-4 grid max-w-5xl gap-4 text-lg leading-relaxed md:grid-cols-2 md:gap-10">
          <p>For Challenge 3, I chose the Tech track to learn SwiftUI by adding one feature to an earlier app. I built a serving indicator on my own and prepared to explain the implementation in a code audit.</p>
          <p>The indicator shows the next server’s name and the side of the court. An even score means the team serves from the right, and an odd score means the left. The app checks who’s standing on that side to pick the player.</p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {serveExamples.map(({ score, side, label }) => (
            <figure key={score} className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
              <Image src={`/work/badminkuy/serve-${side}.webp`} alt={`Blue Team, Player 1, Service dari ${label}`} width={1280} height={590} sizes="(min-width: 1200px) 540px, (min-width: 640px) 45vw, 90vw" className="h-auto w-full rounded-xl" />
              <figcaption className="mt-3 text-sm text-muted">Example score {score} · Serve from the {side}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
