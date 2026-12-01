export function RestMeCaseStudy() {
  return (
    <section id="restme-gameplay" aria-labelledby="restme-gameplay-title" className="mt-14 scroll-mt-28 border-t border-ink/20 pt-8">
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <h2 id="restme-gameplay-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            From tapping to dragging the plate
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            The first version used taps. My mentor suggested trying drag-and-drop, so I kept taps for choosing ingredients and cooking, and added dragging for serving. It was the hardest interaction for me to build.
          </p>
          <p className="mt-4 leading-relaxed">
            In SpriteKit, I made the plate follow the player’s finger. The game checks whether the drop lands on a hungry monster and the burger is complete. I used AI for technical guidance and debugging when I got stuck.
          </p>
          <a href="https://github.com/Rahmandhiika/Restaurant-Tamer-RestMe-" className="mt-3 inline-flex min-h-11 items-center font-bold underline underline-offset-4">
            View source on GitHub →
          </a>
        </div>
        <figure>
          <video controls playsInline preload="none" poster="/work/restme/serve.webp" aria-label="RestMe serving gameplay" className="aspect-video w-full rounded-3xl bg-ink">
            <source src="/work/restme/serving-demo.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-2 text-sm text-muted">The finished plate follows the finger to the monster.</figcaption>
        </figure>
      </div>
    </section>
  );
}
