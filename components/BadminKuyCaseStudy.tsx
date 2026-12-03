import Image from "next/image";
import type { Img } from "@/content/types";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";

// Sources: badminkuyyy/case-study/CASE-STUDY.md (team deck Badminkuyyy_Presen.pdf, repo history,
// commit 4c5c490 for the serve indicator) and Dika's answers on 2026-12-04.

function Artifact({ src, width, height, alt, caption, sizes }: Img & { sizes: string }) {
  return (
    <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-2">
      <a href={src} aria-label={`Open full-size image: ${alt}`} className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full rounded-[18px]" />
      </a>
      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

// Landscape iPhone mockups (dark bezel, transparent outside), made from the team's final screens.
function Phone({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  return (
    <figure className="min-w-0">
      <Image src={`/work/badminkuy/${name}.webp`} alt={alt} width={1354} height={654} sizes="(min-width: 1024px) 440px, 90vw" className="h-auto w-full drop-shadow-[0_10px_18px_rgb(22_24_29/22%)]" />
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

const flow = ["Each team gets a hand sign", "Players check their sign on camera", "A sign adds a point to that team", "A crown marks the winner"];

const serveExamples = [
  { score: 1, side: "left", label: "Kiri", parity: "odd" },
  { score: 2, side: "right", label: "Kanan", parity: "even" },
];

export function BadminKuyCaseStudy({ comparison }: { comparison: Img }) {
  return (
    <div>
      <CaseSection part="problem" title="Novice players lose the score in the middle of a game">
        <p className="max-w-3xl">
          People new to badminton mostly play doubles for fun. In our interviews they said they lose track of the score
          mid-rally because they’re focused on playing, so they lean on a friend to keep it. At the courts we saw no point
          counters and small arguments about the score, which paused games.
        </p>
        <Facts items={[
          { label: "My role", value: "Team challenge: project manager and designer. Tech challenge: a solo SwiftUI feature, explained in a code audit." },
          { label: "Team", value: "Six people at Apple Developer Academy for the team challenge. The Tech challenge was mine alone." },
          { label: "Timeline", value: "Team challenge Apr – May 2026. The Tech challenge came later and built on the same app." },
          { label: "Platform", value: "iPhone app in SwiftUI. Vision reads hand poses from the front camera." },
          { label: "Constraints", value: "One phone at the side of the court has to read hand signs from players mid-game. Our users were novices, not competitive players." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="From two iPhones to one">
        <p className="max-w-3xl">
          Our first challenge, “elevate the badminton experience for newbie players,” was too broad. We interviewed seven
          players, did desk research and watched games at the courts. Scorekeeping kept coming up as the main friction, so
          we narrowed the challenge to making scoring simple for novice players.
        </p>
        <div className="grid gap-5 md:grid-cols-[15rem_minmax(0,1fr)] md:items-start">
          <div className="max-w-60"><Artifact src="/work/badminkuy/persona.webp" width={638} height={1228} sizes="240px"
            alt="Illustrated persona card for a novice player, quoting “I want to play badminton with fun without worrying about my current abilities”"
            caption="Our persona: a novice who plays for fun and doesn’t want to keep score." /></div>
          <div className="flex flex-col gap-5">
            <p>
              We storyboarded two concepts and tested both with eight players across five sessions. Concept 1 put two
              iPhones on the umpire chair to judge line calls and count points. Concept 2 used one iPhone that adds a point
              when a player shows their team’s hand sign.
            </p>
            <p>
              Every session questioned whether setting up two iPhones was worth it, and placing two phones was hard. Most
              players preferred the single phone with hand signs, so we dropped Concept 1.
            </p>
          </div>
        </div>
        <Artifact {...comparison} sizes="(min-width: 1024px) 900px, 92vw"
          caption="Concept testing storyboards: two iPhones as line judge and scorer (before), one iPhone with hand signs (after)." />
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] md:items-center">
          <Artifact src="/work/badminkuy/hand-signs.webp" width={1600} height={736} sizes="(min-width: 768px) 560px, 92vw"
            alt="Setup screen showing a thumb-and-pinky hand sign for Team Blue and a peace sign for Team Red, with poses to view or undo the score"
            caption="The start of the flow: each team sees the hand sign that scores for them." />
          <ol aria-label="Scoring flow" className="grid gap-2 text-base">
            {flow.map((step, i) => (
              <li key={step} className="rounded-xl border border-ink/15 bg-cream px-4 py-2"><span className="font-bold text-blue-ink">{i + 1}.</span> {step}</li>
            ))}
          </ol>
        </div>
      </CaseSection>

      <CaseSection part="solution" title="One phone, one sign per team, and the next server">
        <Decision
          title="One iPhone instead of two"
          chose="As a team, we built the single-phone concept: one iPhone at the side of the court adds a point when a player shows a hand sign."
          alternatives="Two iPhones on the umpire chair acting as line judge and automatic scorer."
          why="All five test sessions questioned the effort of setting up two phones, and most players preferred one. Novices wanted to play, not set up equipment."
          tradeoff="The app no longer judges whether a shuttle is in or out. Players still agree on who won the rally, then signal it."
        >
          <Phone name="screen-live" alt="Live score screen at 20 to 19, with a large blue card and a large red card, each showing its team’s hand sign"
            caption="Live score: one large card per team, readable from the court." />
        </Decision>
        <Decision
          title="One hand sign per team"
          chose="Each team scores with its own sign: thumb and pinky for Blue, a peace sign for Red. Separate signs view or undo the score."
          alternatives="A single “point” sign followed by picking a team. This is a retrospective comparison; I don’t have the team’s notes on rejected gestures."
          why="One sign means one action per point, with no extra step between rallies. A different sign for each team keeps the two inputs apart."
          tradeoff="Players have to remember which sign is theirs, so the setup screen and the score cards both show it."
        >
          <Phone name="screen-winner" alt="Winner screen at 19 to 21 with a crown above the red card and a prompt to show a pose to play again"
            caption="Game end: a crown marks the winning team." />
        </Decision>
        <section id="badminkuy-serve" aria-label="Who serves next?" className="scroll-mt-28">
          <Decision
            title="Who serves next? My solo SwiftUI feature"
            chose="For the Tech challenge, I added a three-second screen after each point that names the next server and the side of the court. An even score serves from the right, an odd score from the left, and the app checks which player stands on that side."
            alternatives="Asking players to enter the server after each rally. This is a retrospective comparison."
            why="In badminton the serving side follows the score, so the app can work it out with no extra input."
            tradeoff="The result depends on the starting positions. If players line up differently from what the app expects, it names the wrong server. I built the views and the score rules; AI helped with the starting-server and serve-hold logic, which I explained in the code audit."
          >
            <div className="grid gap-4">
              {serveExamples.map(({ score, side, label, parity }) => (
                <figure key={score} className="min-w-0 rounded-2xl border border-ink/15 bg-cream p-2">
                  <Image src={`/work/badminkuy/serve-${side}.webp`} alt={`Serve screen for Team Blue, Player 1: “Service dari ${label}” (serve from the ${side}) at an ${parity} score`} width={1280} height={590} sizes="(min-width: 1024px) 440px, 90vw" className="h-auto w-full rounded-xl" />
                  <figcaption className="mt-2 text-sm text-muted">Example score {score} · Serve from the {side}</figcaption>
                </figure>
              ))}
              <p className="text-sm text-muted">Rendered from the real SwiftUI view in the iOS Simulator with sample scores.</p>
            </div>
          </Decision>
        </section>
      </CaseSection>

      <CaseSection part="validation" title="What concept testing proved, and what it didn’t">
        <Evidence
          proven={[
            "Eight players in five concept-testing sessions all questioned the two-iPhone setup. Most preferred one iPhone with hand signs.",
            "The team shared a TestFlight beta at the final presentation. The link is now closed.",
            "The serve screens come from the real SwiftUI view, not a mockup.",
          ]}
          assumed={[
            "We tested concepts, not the built app. How reliably Vision reads hand signs from court distance and lighting during a real game hasn’t been measured.",
            "Whether hand signs reduce score arguments in real games is also unmeasured.",
          ]}
        />
        <p className="max-w-3xl">
          Looking back, our first interviews had no clear target and some leading questions. They got more useful once we
          kept them relaxed and focused on how people actually play. Next I’d test the built app in a real doubles game and
          count misread signs and score corrections.
        </p>
      </CaseSection>
    </div>
  );
}
