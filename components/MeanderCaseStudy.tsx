import Image from "next/image";
import type { Img } from "@/content/types";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";

export function MeanderCaseStudy({ comparison }: { comparison: Img }) {
  return (
    <>
      <CaseSection part="problem" title="Finding somewhere new to walk">
        <p>
          Urban explorers looked across social media and maps for unfamiliar places and local events.
          With information scattered, they often discovered places by chance or returned to familiar spots.
        </p>
        <Facts items={[
          { label: "My role", value: "Design Lead. I split the work and coached two teammates in Figma." },
          { label: "Scope", value: "An iPhone prototype for The Breeze BSD during Apple Developer Academy’s June–July 2026 challenge." },
        ]} />
        <Image src="/work/meander/card-map.webp" alt="Map of The Breeze BSD and its surrounding paths, the area used for the prototype" width={1080} height={750} className="h-auto max-h-72 w-full rounded-2xl object-cover" />
      </CaseSection>

      <CaseSection part="approach" title="Finding out why people walk for fun">
        <p>
          I interviewed five people at GBK and two in Blok M. Our team grouped the interviews by theme and narrowed
          the project from general walkability to people who enjoyed wandering, taking pictures, and finding overlooked
          places. A conversation with Gang-Gangan showed how local stories and documenting a walk can make it memorable.
        </p>
        <p>
          We used The Breeze BSD to try a route alongside community events. The early route asked people to complete
          six tasks. Prototype feedback flagged the workload, the reward, and the similarity of the map pins.
        </p>
        <figure id="meander-quests" className="scroll-mt-28 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
          <a href={comparison.src} aria-label="Open full-size Meander quest comparison" className="block rounded-xl focus-visible:outline-2 focus-visible:outline-ink">
            <Image src={comparison.src} alt={comparison.alt} width={comparison.width} height={comparison.height} sizes="(min-width: 1200px) 960px, 90vw" className="h-auto w-full rounded-xl" />
          </a>
          <figcaption className="px-1 pb-1 pt-3 text-sm text-muted">{comparison.caption}</figcaption>
        </figure>
      </CaseSection>

      <CaseSection part="solution" title="Three changes after prototype feedback">
        <Decision
          title="Six quests became three"
          chose="I proposed cutting the route to three sequential quests. The team revised the route and gave each card a reference photo of the location."
          alternatives="Keep six stops or trim the route to four, as one tester suggested."
          why="Testers described six quests as overwhelming. I wanted visitors to have time to explore in between tasks."
          tradeoff="A shorter route gives visitors fewer structured stops."
        >
          <Image src="/work/meander/card-stop-1.webp" alt="A reference photo of the Community Area sign used for one of the three revised quest cards" width={960} height={467} className="h-auto w-full rounded-xl" />
        </Decision>
        <Decision
          title="Turn the quest photos into a keepsake"
          chose="Devi designed the photo-strip frame. I brought the artwork into Figma and arranged the reward layout."
          alternatives="Keep the original reward or explore a stamp hunt with a postcard."
          why="Feedback said the reward felt too small for the effort. A photo strip gave people a way to keep the photos they took."
          tradeoff="The reward depends on people wanting to take and keep those photos."
        >
          <Image src="/work/meander/reward-feedback.webp" alt="Final presentation slide pairing feedback on the reward with the revised blue photo strip" width={1050} height={591} className="h-auto w-full rounded-xl" />
        </Decision>
        <Decision
          title="Make quest and event pins easier to distinguish"
          chose="The team changed the map hierarchy and added text labels to distinguish quests from events."
          alternatives="Keep the similar pin shapes and rely on their colors."
          why="People confused the two markers. The team’s feedback notes also called for labels to help color-blind users."
          tradeoff="Showing labels takes more space on the map."
        >
          <Image src="/work/meander/marker-feedback.webp" alt="Final presentation slide comparing the color-coded map pins with labelled markers and the revised quest and event panel" width={1050} height={591} className="h-auto w-full rounded-xl" />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="What the prototype feedback established">
        <Evidence
          proven={[
            "The original feedback flagged the length of the quest route, the value of the reward, and confusing markers.",
            "The final prototype shows three photo quests, the revised photo strip, and distinct quest and event markers.",
            "Our team and mentor tried the revised prototype.",
          ]}
          assumed={[
            "The shorter route leaves people more time to explore on their own.",
            "Visitors find the photo strip more rewarding and can distinguish the markers without help.",
          ]}
        />
        <p>
          In a follow-up at The Breeze, I’d watch first-time visitors pick a pin, complete the route, and decide
          whether to keep exploring between stops.
        </p>
        <Image src="/work/meander/screens.webp" alt="Three final Meander screens showing nearby events, a quest, and an event detail" width={1600} height={1050} className="h-auto w-full max-w-2xl rounded-2xl" />
      </CaseSection>
    </>
  );
}
