import Image from "next/image";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { Icon } from "./Icon";

// Sources: MazDu/case-study/CASE-STUDY.md (PRD, .agent/ logs, commit history of the private repo),
// the itch.io jam page (judge feedback) and Dika's answers on 2026-12-04.
const testFlightUrl = "https://testflight.apple.com/join/3uvGXrdn";
const itchUrl = "https://rahmandhika.itch.io/mazdu";
const jamUrl = "https://itch.io/jam/very-disco-game-jam-2026-3/rate/5052010";
const repoUrl = "https://github.com/Rahmandhiika/MazDu";

function Artifact({ src, width, height, alt, caption, sizes }: { src: string; width: number; height: number; alt: string; caption: string; sizes: string }) {
  return (
    <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-2">
      <a href={src} aria-label={`Open full-size image: ${alt}`} className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full rounded-[18px]" />
      </a>
      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

// iPhone mockups (dark bezel, transparent outside), made from real recordings of the app.
function Phone({ name, alt, caption }: { name: string; alt: string; caption: string }) {
  return (
    <figure className="mx-auto w-full max-w-60 min-w-0">
      <Image src={`/work/mazdu/${name}.webp`} alt={alt} width={610} height={1268} sizes="240px" className="h-auto w-full drop-shadow-[0_10px_18px_rgb(22_24_29/22%)]" />
      <figcaption className="mt-2 text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

const timeline = [
  { date: "19 – 20 Sep", text: "Started solo, wrote the PRD and listed networking as the first thing to prove." },
  { date: "20 Sep", text: "Two physical iPhones paired. Maze, D-pad and progress sync followed the same day." },
  { date: "22 – 24 Sep", text: "Dice, the four skills and the match flow, tuned after each round of play on real phones." },
  { date: "25 – 26 Sep", text: "Audited the build and fixed five blocking bugs before the public beta." },
  { date: "26 Sep", text: "Ran the booth at the showcase, alone." },
];

const deviceChecks = [
  "Pairing over the local network with Bluetooth turned off",
  "Rapid attacks back and forth",
  "Rematch and the shared countdown",
  "Recovery when one player force-quits mid-match",
];

export function MazDuCaseStudy() {
  return (
    <div>
      <CaseSection part="problem" title="Two friends, two phones, and no internet to count on">
        <p className="max-w-3xl">
          Friends sitting side by side often need internet, an account or a server before they can play against each other
          on their phones, so a quick game never starts. The game jam added its own limits: the theme was COMPACT, the game had
          to run on iPhone, and it would be shown at an offline booth.
        </p>
        <Facts items={[
          { label: "My role", value: "Everything, solo: game design, SwiftUI code, testing on two iPhones, and running the booth." },
          { label: "Event", value: "Very Disco Game Jam vol. 3 (2026.3) at Apple Developer Academy, theme COMPACT. Offline showcase on 26 Sep 2026." },
          { label: "Team and time", value: "Just me, in about a week (19 – 25 Sep 2026), while I was also working on Stride. Teams usually had three to six people." },
          { label: "Platform", value: "iPhone, SwiftUI, MultipeerConnectivity. AI coding assistants helped with code and debugging, which the jam allowed." },
          { label: "Constraints", value: "No AI-generated art or audio. Judged on core loop, cohesion, and feeling distinctly Apple." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="Prove the two phones can talk, then build the game around it">
        <p className="max-w-3xl">
          With one week and no teammates, I wrote a short PRD first. It read COMPACT as a constraint: four directions and two
          buttons, one fixed screen, and a strict time limit. It also put the riskiest part first, because if two iPhones
          couldn’t find each other, there was no game.
        </p>
        <div className="grid gap-5 md:grid-cols-2 md:items-start">
          <blockquote className="rounded-3xl border border-ink/15 bg-cream p-5 text-base md:p-6">
            <p className="text-sm font-bold text-blue-ink">From my PRD, translated from Indonesian</p>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
              <li>Two players race down a maze, attack each other with random skills over a peer-to-peer link between iPhones, and the furthest one wins.</li>
              <li>Controls limited to four directions and two skill buttons, like the organizers’ “four buttons only” example.</li>
              <li>Development priority 1: networking. Pair and exchange one test message before investing in anything else.</li>
            </ul>
          </blockquote>
          <ol aria-label="Build timeline" className="grid gap-2 text-base">
            {timeline.map((step) => (
              <li key={step.date} className="rounded-xl border border-ink/15 bg-surface px-4 py-2">
                <span className="font-bold text-blue-ink">{step.date}</span> · {step.text}
              </li>
            ))}
          </ol>
        </div>
        <p className="max-w-3xl">
          The Simulator can’t find a second phone, so every multiplayer change was tested on two real iPhones. Before the
          showcase, I sketched a how-to-play board for the booth monitor, because I would be the only one there to explain the game.
        </p>
        <Artifact src="/work/mazdu/booth-sketch.webp" width={1440} height={820} sizes="(min-width: 1024px) 900px, 92vw"
          alt="Handwritten how-to-play board in Indonesian explaining dice, the Diamond and Circle buttons, the four skills, and a sketch of the D-pad layout"
          caption="My handwritten guide on the booth monitor: dice, the two buttons and the four skills, in Indonesian." />
      </CaseSection>

      <CaseSection part="solution" title="Four decisions that shaped the duel">
        <Decision
          title="The phones talk to each other, not to a server"
          chose="MultipeerConnectivity connects the two iPhones directly. Both phones build the same maze from a shared seed, so only small messages travel: the start signal, progress about every half second, and attacks."
          alternatives="An online server or matchmaking service, or one shared phone that players pass back and forth."
          why="The booth was offline, the jam rewarded games that feel distinctly Apple, and a shared seed keeps the network traffic tiny."
          tradeoff="Every match needs two physical iPhones, and Switch uses an opponent position that can be half a second old."
        >
          <Phone name="tutorial" alt="MazDu ready screen with the four skill icons, the hold and tap instructions, and You and Enemy ready slots"
            caption="Ready check: both phones confirm before the countdown." />
        </Decision>
        <Decision
          title="A connecting moment without faking the distance"
          chose="I first tried Nearby Interaction so the phones would pair only when brought close together. I reverted it after testing and kept an instant connection with a haptic tap and a short “opponent found” message."
          alternatives="Keep debugging the ultra-wideband ranging, or add a fake delay that pretends to measure distance."
          why="On two real iPhones, permission was granted and the tokens were exchanged, but no distance reading arrived after ten attempts. I had agreed on this exit plan before building it."
          tradeoff="The “bring your phones together” ritual is gone. Phones now connect anywhere in range, so I made each phone accept one pending opponent at a time, which keeps a crowded booth from mixing up two matches."
        >
          <Phone name="title" alt="MazDu title screen inside a handheld-console shell, with Play and Credits in the menu"
            caption="The handheld shell: D-pad, Diamond and Circle." />
        </Decision>
        <Decision
          title="Make every fork in the maze a real choice"
          chose="I widened the maze from 5 to 11 cells so forks sit beyond the edge of the screen, biased generation toward turns, and added a finish line. Reaching it wins instantly; otherwise the player furthest down after 180 seconds wins."
          alternatives="Switch to a different maze algorithm, or keep the narrow maze and only add more obstacles."
          why="Playing early builds, the maze felt railroaded: the whole width was visible, and holding down kept working."
          tradeoff="A wider maze means the two players rarely meet. The judges pointed this out later."
        >
          <Phone name="gameplay" alt="MazDu race screen with the timer at 100 seconds, an enemy indicator, the player in the maze, and the skill shelf below"
            caption="The race: timer, opponent indicator and skill shelf." />
        </Decision>
        <Decision
          title="Dice give players a reason to approach the hazards"
          chose="Each moving obstacle guards a die. A die unlocks the Diamond button, which rolls one of four skills: Darken, Freeze, Switch or Shield. Attacks show a 3-2-1 warning on the opponent’s phone, and Shield blocks them."
          alternatives="Skills on a cooldown timer only, or the PRD’s first three skills, including one that cleared obstacles."
          why="Tying skills to the hazards adds risk and reward to the route. The warning makes an attack readable and gives Shield a moment to matter."
          tradeoff="You can’t see your attack land, because each player only sees their own maze. Booth visitors asked for exactly that."
        >
          <Phone name="result" alt="MazDu result screen titled Winner Player, comparing skills used, stuns and progress for You and Enemy"
            caption="Results compare skills used, stuns and progress." />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="It ran smoothly, but the players rarely met">
        <div className="grid gap-5 md:grid-cols-2 md:items-start">
          <div className="flex flex-col gap-3 rounded-3xl border border-ink/10 bg-surface p-5 md:p-6">
            <h3 className="text-xl font-bold tracking-tight">Tested on two real iPhones</h3>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-base">
              {deviceChecks.map((check) => <li key={check}>{check}</li>)}
            </ul>
          </div>
          <Artifact src="/work/mazdu/booth.webp" width={760} height={900} sizes="(min-width: 768px) 360px, 92vw"
            alt="Dika giving a thumbs up at the MazDu booth while visitors play on iPhones in front of the MazDu poster"
            caption="At the booth on 26 Sep 2026. Visitors’ faces are left out." />
        </div>
        <Evidence
          proven={[
            "The build passed physical two-iPhone tests and went out as a public TestFlight beta.",
            "Many visitors played at the booth (I didn’t count them). They said they liked playing together. Several wanted to see their opponent, so they could tell when a skill hit.",
            <>Four judges left written feedback. One wrote, “The multiplayer match ran smoothly, and we were able to play without any hassle.”</>,
            <>The same judge added, “I managed to collect plenty of skills but managed to use none because we did not cross path at all.” Others asked what makes winning against another person meaningful.</>,
          ]}
          assumed={[
            "That starting players closer, shrinking the maze or adding a shared bottleneck would make them meet and use skills. I haven’t tested it.",
            "How many booth players finished a match, and how many used a skill. Neither was counted.",
          ]}
        />
        <div className="theme-light flex flex-col gap-4 rounded-3xl bg-[#0f380f] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <Image src="/work/mazdu/app-icon.webp" alt="MazDu app icon" width={192} height={192} sizes="64px" className="size-16 rounded-[22%]" />
            <div>
              <p className="text-xl font-bold tracking-tight text-white">Play it</p>
              <p className="text-sm text-[#cfe8b0]">Free public beta. You need two iPhones nearby.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={testFlightUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#9bbc0f] px-6 font-bold text-[#0f380f] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Join on TestFlight
              <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </a>
            {[{ href: itchUrl, label: "itch.io" }, { href: jamUrl, label: "Jam entry" }, { href: repoUrl, label: "GitHub" }].map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-5 font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Limitations</h3>
            <p className="mt-2">I built and tested it in a week. I kept no player counts at the booth, and one judge could only review it from a gameplay video because it needs two players.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">What I’d do next</h3>
            <p className="mt-2">Start both players near each other and add a narrow section they must share, then show the opponent on screen when a skill lands. Then I’d count how many matches end with a skill used.</p>
          </div>
        </div>
      </CaseSection>
    </div>
  );
}
