import Image from "next/image";
import type { ReactNode } from "react";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { Icon } from "./Icon";
import { MeanderBeforeAfter } from "./MeanderBeforeAfter";

// Sources for every claim: Meander/case-study/CASE-STUDY.md and Meander/docs/RISET-MIRO.md in the project folder.
// Screens and artifacts are exported from the team's final presentation, without its slide navigation.
const prototypeUrl = "https://www.figma.com/proto/9ewKuUdZPBZ7qSvd6qEPG8/Challenge-4?node-id=2633-2882&p=f&viewport=-1761%2C177%2C0.05&t=5ZqCd068k9LDb9WX-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2633%3A2882&page-id=0%3A1";
const screen = (name: string, alt: string) => ({ src: `/work/meander/${name}.webp`, alt });

const rowClass = "grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-start md:gap-8";
type Stop = { date: string; title: string; body: ReactNode; media?: ReactNode; finish?: boolean };

// Same route line as the Stride case study (CSS .stride-route), drawn as the visitor scrolls.
function Route({ label, stops }: { label: string; stops: Stop[] }) {
  return (
    <ol aria-label={label} className="stride-route">
      {stops.map((stop) => (
        <li key={stop.title} className="stride-stop" data-finish={stop.finish || undefined}>
          <div className={stop.media ? rowClass : "max-w-3xl"}>
            <div className="min-w-0">
              <p className="text-sm font-bold text-blue-ink">{stop.date}</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight">{stop.title}</h3>
              <div className="mt-2 flex flex-col gap-3 text-base leading-relaxed sm:text-lg">{stop.body}</div>
            </div>
            {stop.media}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Artifact({ src, width, height, alt, caption }: { src: string; width: number; height: number; alt: string; caption: string }) {
  return (
    <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-2">
      <a href={src} aria-label={`Open full-size image: ${alt}`} className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 90vw" className="w-full rounded-[18px]" />
      </a>
      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function MeanderCaseStudy() {
  return (
    <div>
      <CaseSection part="problem" title="People who walk to explore can’t find what’s around them">
        <p className="max-w-3xl">
          Some people in Jakarta walk for fun: to wander, find a hidden spot, or take pictures. But what’s worth seeing nearby,
          and which communities meet there, is spread across Instagram, TikTok and Google Maps. So they find places by chance,
          or go back to the ones they already know.
        </p>
        <Facts items={[
          { label: "My role", value: "Design Lead. I split the design work, coached the two other designers, who were new to Figma, and did field interviews." },
          { label: "Team", value: "6 at Apple Developer Academy: three designers, including me, and three coders." },
          { label: "Timeline", value: "11 Jun – 9 Jul 2026, five weeks of challenge-based learning." },
          { label: "Platform", value: "iPhone prototype in Figma. Our coders built a SwiftUI proof of concept with a Go backend." },
          { label: "Constraints", value: "Five weeks from a broad theme to a tested prototype. One test location, The Breeze BSD. Quest photos had to come from the camera, within 500 m of the spot." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="From “why don’t people walk?” to “why do they?”">
        <p className="max-w-3xl">
          We started from city livability and the problems of walking in Jakarta. The interviews kept pointing somewhere else:
          to the people who walk because they enjoy it.
        </p>
        <Route label="Research timeline" stops={[
          {
            date: "15 – 19 Jun",
            title: "Talking to people on the street",
            body: (
              <>
                <p>Our team interviewed pedestrians at GBK, Blok M, Tanah Abang and around Binus. I interviewed seven of them: five at GBK and two in Blok M.</p>
                <p>Most talked about heat, cars parked on sidewalks and feeling unsafe at night. But when we grouped the notes on an affinity map, a different group stood out: people who walk to explore, take pictures and see the city the way locals do.</p>
              </>
            ),
          },
          {
            date: "22 – 26 Jun",
            title: "What makes a walk worth it",
            body: (
              <>
                <p>We narrowed the project to walking for fun. People liked getting a little lost and finding hidden gems, but many walked alone because organized walks felt too planned. Community events existed, they just lived on Instagram.</p>
                <p>We also interviewed Gang-Gangan, a community that runs alley walks. Their participants remember the conversations and stories more than the places, and each walk gives them small missions to document what they see. That became the idea for our quests.</p>
              </>
            ),
            media: (
              <Artifact src="/work/meander/today-mission.webp" width={1200} height={852}
                alt="A pink hand-drawn zine page titled Today Mission, with a route map and a list of things to look for and photograph"
                caption="A Gang-Gangan “Today Mission” map, which inspired our quests." />
            ),
          },
          {
            date: "29 Jun – 3 Jul",
            title: "The Urban Explorer, and a name",
            body: (
              <>
                <p>We wrote one persona: an urban explorer who wants to see more than the usual destinations, learn local stories and meet communities without pressure. Gamification alone risked getting boring, and a social app alone depended on communities, so we combined the two: quests to walk, and community events on the same map.</p>
                <p>We called it Meander, “to wander without a fixed destination”, and set the first route at The Breeze BSD.</p>
              </>
            ),
            media: (
              <Artifact src="/work/meander/persona.webp" width={1600} height={768}
                alt="Persona map: current behavior, such as searching across Instagram, TikTok and Google Maps, on the left, and goals, such as exploring beyond popular places and discovering local communities, on the right"
                caption="Our persona: what urban explorers do today, and what they want." />
            ),
          },
          {
            date: "7 Jul",
            title: "The first usability test",
            body: (
              <>
                <p>We asked people to join an event and finish a quest without telling them how. Mentors reviewed it the same day. Three problems came up again and again:</p>
                <ul className="flex list-disc flex-col gap-1 pl-5">
                  <li>Six quests felt heavy. One tester said four would be better.</li>
                  <li>The reward didn’t match the effort.</li>
                  <li>Quest and event pins were hard to tell apart.</li>
                </ul>
                <p>The next day, the team voted on three quests for The Breeze. The decisions below came from this test.</p>
              </>
            ),
            finish: true,
          },
        ]} />
      </CaseSection>

      <CaseSection part="solution" title="Three changes after the first test">
        <div id="meander-quests" className="scroll-mt-28">
          <Decision
            title="Six quests became three"
            chose="I proposed cutting the route to three quests, done in order: recreate a photo at one spot, find the name of the river, and follow the sound of a claw machine. Each card shows a photo of the spot."
            alternatives="Keep six quests, or trim the route to four, as one tester suggested."
            why="Testers found six quests overwhelming, and the payoff felt small. I wanted visitors to have time to explore between quests, which is the point of the app."
            tradeoff="Fewer structured stops on each route."
          >
            <MeanderBeforeAfter
              label="Quest route"
              before={screen("quests-before", "Early route with six quest tiles, each with an icon and a quest type, such as image or text.")}
              after={screen("quests-after", "Revised route with three quest cards, each with a photo of the location, all completed.")}
              beforeNote="Six quests, each shown as an icon, mixing photo and written answers."
              afterNote="Three quests, each with a photo of the spot, unlocked in order. The main button moved from pink to navy for contrast."
            />
          </Decision>
        </div>
        <Decision
          title="Turn the quest photos into a keepsake"
          chose="A photo strip made from the three photos taken on the route. Devi, a teammate, designed the frame; I brought her artwork into Figma and laid out the reward screen."
          alternatives="Keep the written-answer quests, or try a stamp hunt that ends with a postcard, as a mentor suggested."
          why="Testers said the reward didn’t match the effort. A strip of their own photos gives people something to keep and share, and it only needs the camera."
          tradeoff="It works only if people want to take and keep pictures."
        >
          <MeanderBeforeAfter
            label="Quest reward"
            before={screen("reward-before", "Early quest asking visitors to write down the most memorable moment of the walk in a text box.")}
            after={screen("reward-after", "Revised reward: a blue photo strip with the three quest photos and Meander decorations, with save and share buttons.")}
            beforeNote="Some quests asked for a written answer, and the walk ended without much to show for it."
            afterNote="Every quest is a photo, and the three photos become a photo strip to save or share."
          />
        </Decision>
        <Decision
          title="Make quest and event pins easy to tell apart"
          chose="The team kept the place photo in each pin and added a text label, Quest or Event, under it. A sheet at the bottom lists events and quests separately."
          alternatives="Keep the round pins that differed only by color, explained in an onboarding card."
          why="Testers mixed up the two pins, and onboarding cards tend to be skipped. Our notes also called for text labels because one user was color-blind."
          tradeoff="Labels take more space on a small map."
        >
          <MeanderBeforeAfter
            label="Map pins"
            before={screen("markers-before", "Early map with two round photo pins, purple and pink, and an onboarding card explaining the colors.")}
            after={screen("markers-after", "Revised map with teardrop pins labelled Quest and Event, and a bottom sheet introducing Meander.")}
            beforeNote="Purple and pink pins, explained only in an onboarding card."
            afterNote="Each pin is labelled Quest or Event, so color is no longer the only cue."
          />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="What we know, and what we don’t yet">
        <div className="grid gap-5 md:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] md:items-start">
          <figure className="theme-light relative isolate mx-auto w-full max-w-64 overflow-hidden rounded-3xl bg-[#163a8c] p-5">
            <span aria-hidden="true" className="meander-blob-coral" />
            <a href="/work/meander/photo-strip-real.webp" aria-label="Open full-size photo strip" className="block rounded-xl focus-visible:outline-2 focus-visible:outline-white">
              <Image src="/work/meander/photo-strip-real.webp" alt="A Meander photo strip with three real photos taken on a walk, in the blue frame with yellow ribbons and pink hearts"
                width={427} height={1280} sizes="200px" className="mx-auto h-auto w-full max-w-44 rotate-2 rounded-lg shadow-xl" />
            </a>
            <figcaption className="mt-4 text-center text-sm text-[#e4ebff]">A photo strip with real photos, shown in our final presentation.</figcaption>
          </figure>
          <div className="flex min-w-0 flex-col gap-5">
            <Evidence
              proven={[
                "The first test showed that six quests felt heavy, the reward felt too small, and the two pins were easy to confuse.",
                "The revised prototype has three photo quests, the photo strip and labelled pins. Our team and mentor went through it.",
                "Our coders built the camera flow and the quest order in a SwiftUI proof of concept.",
              ]}
              assumed={[
                "That three quests leave people time to explore between stops.",
                "That first-time visitors find the photo strip worth the walk and tell the pins apart without help.",
              ]}
            />
            <div className="flex flex-col gap-4 rounded-3xl bg-[#163a8c] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-4">
                <Image src="/work/meander/app-icon.webp" alt="Meander app icon" width={192} height={192} sizes="64px" className="size-16 rounded-[22%] bg-white" />
                <div>
                  <p className="text-xl font-bold tracking-tight">Try the prototype</p>
                  <p className="text-sm text-[#cfdcff]">The final Figma prototype, from the map to the photo strip.</p>
                </div>
              </div>
              <a href={prototypeUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-[#163a8c] transition hover:bg-[#fce99e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Open in Figma
                <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Limitations</h3>
            <p className="mt-2">We tested the revised prototype only within the team and with a mentor, not with new visitors at The Breeze. The 500 m check and photo submission weren’t finished in the proof of concept.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">What I’d do next</h3>
            <p className="mt-2">Watch first-time visitors at The Breeze: do they pick the right pin, finish all three quests, and keep exploring between stops? Then try one route in another neighborhood, such as Blok M, where we did our interviews.</p>
          </div>
        </div>
      </CaseSection>
    </div>
  );
}
