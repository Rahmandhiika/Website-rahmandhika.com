import Image from "next/image";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { Icon } from "./Icon";

// Sources: RestMe/case-study/CASE-STUDY.md (repo README and spec, vault PRD and PROGRESS, Miro board,
// challenge slide, LinkedIn post) and Dika's answers on 2026-12-04.

const repoUrl = "https://github.com/Rahmandhiika/Restaurant-Tamer-RestMe-";
const pageUrl = "https://rahmandhiika.github.io/Restaurant-Tamer-RestMe-/";
const postUrl = "https://www.linkedin.com/posts/rahmandhika_growth-learning-c9s2-ugcPost-7503986327957319681-yICw/";

function Artifact({ src, width, height, alt, caption, sizes, pixel = false }: {
  src: string; width: number; height: number; alt: string; caption: string; sizes: string; pixel?: boolean;
}) {
  return (
    <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-2">
      <a href={src} aria-label={`Open full-size image: ${alt}`} className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes}
          className={`h-auto w-full rounded-[18px] ${pixel ? "theme-light bg-cream [image-rendering:pixelated]" : ""}`} />
      </a>
      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

// Landscape iPad mockups (dark bezel, transparent outside) of the real game in the iPad Pro 11" simulator.
function Tablet({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  return (
    <figure className="min-w-0">
      <Image src={`/work/restme/${name}.webp`} alt={alt} width={1400} height={987} sizes="(min-width: 1024px) 460px, 90vw" className="h-auto w-full drop-shadow-[0_10px_18px_rgb(22_24_29/22%)]" />
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

const flow = [
  "The creature orders a burger",
  "Tap the plate, then the bun and filling",
  "Tap the meat onto the pan, then tap the pan in time",
  "Drag the finished plate to the creature",
  "The creature reacts to the grade",
];

const midpointNotes = [
  "“It’s all taps, there’s no drag and drop.”",
  "“Research how update and touch work in SpriteKit.”",
  "“Make the combinations into their own assets, like bun + meat.”",
];

export function RestMeCaseStudy() {
  return (
    <div>
      <CaseSection part="problem" title="A whole game concept, and no foundation to build it">
        <p className="max-w-3xl">
          I had a bigger idea called Restaurant Tamer: a restaurant sim where you win a creature over by cooking for it,
          not fighting it. But I had never built a game. I didn’t know how a game loop, timers or touch input work on
          iOS, so the concept had no way to become something playable.
        </p>
        <p className="max-w-3xl">
          The Academy’s 10-day Foundation Challenge asked each of us to set our own learning goal. Mine was “to understand
          the foundation of game development, using growth and learning as my guide.”
        </p>
        <Facts items={[
          { label: "My role", value: "Solo: scope, game design, SpriteKit build and testing." },
          { label: "Timeline", value: "10 days, Aug 31 – Sep 10, 2026, at Apple Developer Academy." },
          { label: "Platform", value: "Landscape iPad game in SwiftUI with an embedded SpriteKit scene, organised as MVVM." },
          { label: "Constraints", value: "Ten days, no game development background, and three learning areas to cover: game design, game logic and state, and SpriteKit." },
          { label: "AI help", value: "Environment art and debugging SpriteKit touch and update-loop issues. I decided the scope, assembly rules, grading thresholds and game design." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="Plan one loop, then let feedback reshape it">
        <p className="max-w-3xl">
          I picked one slice of Restaurant Tamer: a single feeding loop with a grill minigame. It was the only piece that
          touched all three learning areas at a size I could finish. I planned it on a Miro board, first as a rough
          layout, then as a mock with the pixel art I had collected.
        </p>
        <Artifact src="/work/restme/miro-plan.webp" width={1316} height={456} sizes="(min-width: 1024px) 900px, 92vw"
          alt="Two Miro frames: a rough wireframe with an order bubble above three kitchen panels labelled ingredients, grill and serving plate, and the same layout mocked up with the pixel-art creature, pans and a burger"
          caption="Miro plan: the rough layout (“bayangan kasar”) and the first look (“gambaran”), with ingredients, grill and serving plate." />
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-start">
          <Artifact src="/work/restme/pixel-sprites.webp" width={760} height={392} sizes="(min-width: 768px) 520px, 92vw" pixel
            alt="Pixel-art sprites from the game: the fire creature, a plate, a bun, the filling, raw meat, cooked meat, a pan and the finished burger"
            caption="The sprites the loop runs on: creature, four ingredients, cooked meat, pan and burger." />
          <div className="flex flex-col gap-4">
            <p>
              Halfway through, the loop worked, but I had written some of the logic quickly and hardcoded it instead of
              using what SpriteKit already offers. My notes from the midpoint review with my mentor and support team
              (translated):
            </p>
            <ul aria-label="Midpoint feedback" className="flex flex-col gap-2 text-base">
              {midpointNotes.map((note) => (
                <li key={note} className="rounded-xl border border-ink/15 bg-cream px-4 py-2">{note}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:items-center">
          <Artifact src="/work/restme/combined-sprites.webp" width={840} height={228} sizes="(min-width: 768px) 460px, 92vw" pixel
            alt="Four stacked-burger sprites: bun with filling, bun with meat, meat with filling, and the full burger"
            caption="After the review: each ingredient combination got its own sprite instead of stacked layers." />
          <ol aria-label="Final game loop" className="grid gap-2 text-base">
            {flow.map((step, i) => (
              <li key={step} className="rounded-xl border border-ink/15 bg-cream px-4 py-2"><span className="font-bold text-blue-ink">{i + 1}.</span> {step}</li>
            ))}
          </ol>
        </div>
      </CaseSection>

      <CaseSection part="solution" title="One loop, one drag, one skill check">
        <Decision
          title="One feeding loop instead of the whole concept"
          chose="One creature at a time, one burger recipe, and one complete loop from order to reaction."
          alternatives="Parts of the full Restaurant Tamer design: a pantry with many ingredients, several creatures at once, bosses, breeding and exploration."
          why="A small loop I finished would teach me more than many half-built features I didn’t understand. The loop alone already covered game design, state and timers, and SpriteKit."
          tradeoff="RestMe is a vertical slice, not a game you play for long. Sound, more creatures and a deeper ingredient system are left for later."
        >
          <Tablet name="ipad-order" alt="RestMe on an iPad: the fire creature waits with a burger order bubble and a draining order timer above four ingredient plates, a pan and an empty serving counter"
            caption="The loop starts: one creature, one order and a timer." />
        </Decision>
        <section id="restme-gameplay" aria-label="From tapping to dragging the plate" className="scroll-mt-28">
          <Decision
            title="Taps to prepare, a drag to serve"
            chose="After the midpoint review, I kept taps for picking ingredients and cooking, and made serving a drag. The finished plate follows the finger, and the drop only counts on a hungry creature with a complete burger."
            alternatives="Keeping every step a tap, as in my first build, or dragging every ingredient from tray to pan to plate, as I had planned on day 2."
            why="My goal was to learn touch handling, not to polish the feel. One drag at the end taught me SpriteKit touch tracking and drop checks without rebuilding every step."
            tradeoff="The controls aren’t fully consistent: some steps are taps, one is a drag. Players have to learn both."
          >
            <figure>
              <video controls playsInline preload="none" poster="/work/restme/serve.webp" aria-label="RestMe serving gameplay" className="aspect-video w-full rounded-3xl bg-ink">
                <source src="/work/restme/serving-demo.mp4" type="video/mp4" />
              </video>
              <figcaption className="mt-2 text-sm text-muted">The finished plate follows the finger to the creature.</figcaption>
            </figure>
          </Decision>
        </section>
        <Decision
          title="Grade only the grill"
          chose="The only skill check is timing the pan. Taking the meat after the middle marker gives Good, the last 15% gives Perfect, and missing it adds Low meat to the plate automatically. The creature reacts differently to each grade."
          alternatives="Timing every ingredient, or making burnt meat unusable so it had to go in the trash, as an earlier rule did."
          why="The bun and filling have no reason to be timed. One grading point kept the logic small enough to test, so I could focus on getting the state right."
          tradeoff="A missed timing still produces a burger you can serve. Players lose the grade, not the order."
        >
          <Tablet name="ipad-dish-ready" alt="RestMe on an iPad: a finished burger sits on the serving plate while the creature waits with its order bubble"
            caption="A complete burger, ready to drag to the creature." />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="What the 10 days proved">
        <Evidence
          proven={[
            "The full loop runs end to end in the iPad simulator: order, assembly, grill timing, serving and the creature’s reaction.",
            "All 12 behavior checks on the game logic pass, including plate first, the timing grades, automatic Low and the timeout.",
            "The midpoint feedback changed the build: serving became a drag, and ingredient combinations became their own sprites.",
            "A few people at the Academy played it in a small, informal playtest.",
          ]}
          assumed={[
            "Whether the grill timing feels fair to players. I didn’t record the playtest results or measure how often players hit Perfect.",
            "My verification notes cover the iPad simulator, not a real device.",
          ]}
        />
        <Artifact src="/work/restme/challenge-slide.webp" width={1600} height={902} sizes="(min-width: 1024px) 900px, 92vw"
          alt="RestMe challenge slide: the challenge, choice and outcome, what AI helped with and what I decided, the tools, and three gameplay screenshots from the iPad simulator"
          caption="The one-slide summary I made at the end of the challenge." />
        <p className="max-w-3xl">
          The biggest lesson was scope discipline. I’m continuing RestMe beyond the challenge, with a release on the
          App Store as the goal. Before that, I’ll run a proper playtest and count Perfect, Good and Low results, then add
          sound and more creatures before growing the ingredient system.
        </p>
        <div className="flex flex-col gap-4 rounded-3xl bg-[#a3271b] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <Image src="/work/restme/app-icon.webp" alt="RestMe app icon" width={156} height={156} sizes="64px" className="size-16 shrink-0 rounded-[22%] bg-white" />
            <div>
              <p className="text-xl font-bold tracking-tight">Read the code</p>
              <p className="text-sm text-[#ffe1d6]">
                The SwiftUI and SpriteKit source on GitHub. Also: the{" "}
                <a href={pageUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-2">project page</a>{" "}and the{" "}
                <a href={postUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-2">LinkedIn post</a>.
              </p>
            </div>
          </div>
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-[#a3271b] transition hover:bg-[#ffe1d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            View on GitHub
            <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </a>
        </div>
      </CaseSection>
    </div>
  );
}
