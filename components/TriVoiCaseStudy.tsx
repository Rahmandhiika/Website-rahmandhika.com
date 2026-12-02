import Image from "next/image";
import type { Img } from "@/content/types";

const screens = [
  { file: "world", title: "Explore the clearing", alt: "A top-down forest clearing with pixel-art characters on personalized platforms." },
  { file: "song", title: "Choose how to record", alt: "The song picker offers free recording and karaoke." },
  { file: "record", title: "Record a character’s part", alt: "Dika’s recording screen shows his character, an assigned lyric segment, and recording controls." },
];

export function TriVoiCaseStudy({ animation }: { animation: Img }) {
  return (
    <div className="mt-14 space-y-12 sm:space-y-16">
      <section aria-labelledby="trivoi-characters" className="grid items-start gap-7 border-t border-ink/20 pt-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <h2 id="trivoi-characters" className="font-display text-2xl uppercase leading-tight sm:text-3xl">Turning friends into characters</h2>
          <p className="mt-4 text-lg leading-relaxed">For my first Academy challenge, I wanted to make a keepsake for my mentoring group. I based the characters on my friends and myself, with platforms inspired by each person’s interests.</p>
          <p className="mt-4 leading-relaxed">I chose a top-down world to keep the scope manageable. For my first attempt at pixel art, I generated references with Gemini and traced them in Aseprite.</p>
        </div>
        <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
          <Image src={animation.src} alt={animation.alt} width={animation.width} height={animation.height} sizes="(min-width: 1024px) 54vw, 90vw" className="h-auto w-full rounded-xl" />
          <figcaption className="mt-3 text-sm text-muted">{animation.caption}</figcaption>
        </figure>
      </section>
      <section id="trivoi-karaoke" aria-labelledby="trivoi-karaoke-title" className="scroll-mt-28 border-t border-ink/20 pt-8">
        <h2 id="trivoi-karaoke-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">Giving each character a part to sing</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">My mentor challenged me to add voice recording and karaoke. I tried using AI to divide the lyrics, then assigned each character a fixed segment myself after the suggestions didn’t fit.</p>
        <ol className="mt-6 grid gap-5 sm:grid-cols-3">
          {screens.map(({ file, title, alt }) => (
            <li key={file} className="min-w-0">
              <figure className="flex h-full flex-col items-center rounded-3xl border border-ink/15 bg-surface p-4">
                <a href={`/work/trivoi/${file}.webp`} aria-label={`Open full-size screenshot: ${title}`} className="block w-full max-w-[230px] overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-ink">
                  <Image src={`/work/trivoi/${file}.webp`} alt={alt} width={640} height={1295} sizes="(min-width: 640px) 230px, 75vw" className="h-auto w-full" />
                </a>
                <figcaption className="mt-3 text-center font-bold">{title}</figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="trivoi-swift" className="rounded-3xl border border-ink/15 bg-surface p-6 sm:p-8">
        <h2 id="trivoi-swift" className="font-display text-2xl uppercase leading-tight sm:text-3xl">My first Swift project</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">I was new to Swift, so I wrote the initial logic in Java and used AI to help translate it into Swift. It was my first chance to explore AI-assisted coding on a project of my own.</p>
      </section>
    </div>
  );
}
