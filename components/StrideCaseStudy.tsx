import Image from "next/image";
import type { ReactNode } from "react";
import type { Img } from "@/content/types";
import { projects } from "@/content/projects";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { Icon } from "./Icon";
import { StrideBeforeAfter } from "./StrideBeforeAfter";
import { StrideFilm } from "./StrideFilm";

// Sources for every claim: Frontend-Stride/case-study/CASE-STUDY.md in the Stride repo.
const screen = (src: string, alt: string, width = 402, height = 874) => ({ src: `/work/stride/${src}.webp`, width, height, alt });
const appStoreUrl = projects.find((p) => p.slug === "stride")?.appStoreUrl;

const observations = [
  ["A rider leaves the route", "The off-route alert appeared on the test iPhones."],
  ["Cellular connection is turned off", "The app prompted riders to switch to offline mode, and riders on motorcycles could use the call without a cellular connection."],
  ["Riders press controls with gloves", "Mute, deafen and opening the trip sheet all worked with touchscreen gloves."],
  ["Riding offline for a long stretch", "The battery drained fast, because each phone keeps sending signal to the others."],
  ["A phone call comes in", "The rider dropped out of the group call, while navigation kept running."],
  ["A stop is removed mid-tour", "The tour history lost the distance ridden before that stop."],
] as const;

// Text and media columns share one ratio, so every row on the route lines up.
const rowClass = "grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-start md:gap-8";

type Stop = { date: string; title: string; body: ReactNode; media?: ReactNode; extra?: ReactNode; finish?: boolean };

// Stops sit on one route line, drawn as the visitor scrolls (CSS .stride-route).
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
          {stop.extra && <div className={`mt-6 ${rowClass}`}>{stop.extra}</div>}
        </li>
      ))}
    </ol>
  );
}

function Photo({ img, caption, className = "" }: { img: Img; caption: string; className?: string }) {
  return (
    <figure className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-2">
      <a href={img.src} className="block rounded-[18px] focus-visible:outline-2 focus-visible:outline-ink">
        <Image src={img.src} alt={img.alt} width={img.width} height={img.height}
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 90vw" className={`w-full rounded-[18px] object-cover ${className}`} />
      </a>
      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

function AppStoreCard() {
  if (!appStoreUrl) return null;
  return (
    <div className="flex min-w-0 flex-col gap-5 rounded-3xl bg-[#0e254e] p-5 text-white sm:p-6">
      <div className="flex items-center gap-4">
        <Image src="/work/stride/app-icon.webp" alt="Stride app icon" width={192} height={192} sizes="72px" className="size-[4.5rem] rounded-[22%] shadow-lg" />
        <div className="min-w-0">
          <p className="text-xl font-bold tracking-tight">Stride</p>
          <p className="text-sm text-[#dcecff]">Group touring app for iPhone</p>
          <p className="mt-1 text-sm text-[#dcecff]">Live since 26 Nov 2026</p>
        </div>
      </div>
      <a href={appStoreUrl} className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-[#0e254e] transition hover:bg-[#dcecff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        Get it on the App Store
        <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}

export function StrideCaseStudy({ fieldPhoto }: { fieldPhoto: Img }) {
  return (
    <div>
      <CaseSection part="problem" title="Riders who fall behind lose the group, and often the signal too">
        <p className="max-w-3xl">On a group motorcycle tour, a rider who falls behind or misses a turn is cut off from the group, and often doesn’t notice until it’s too late. Out of town the signal drops too, so a WhatsApp call no longer gets through and nobody knows where that rider last was. The group can’t regroup.</p>
        <Facts items={[
          { label: "My role", value: "Lead Product Designer. I owned and directed the UI and design system; Holy, a teammate, designed part of the UI." },
          { label: "Team", value: "6 at Apple Developer Academy: a project manager, a tech lead, three engineers (one also designed, one also ran marketing), and me." },
          { label: "Timeline", value: "Sep 2026 – now. Released on the App Store on 26 Nov 2026, and we plan to keep building it." },
          { label: "Platform", value: "iPhone app built in SwiftUI, designed in Figma." },
          { label: "Constraints", value: "About 10 weeks from first idea to release. Riders wear gloves and only glance at a phone on the handlebar. Without signal, the group call reaches only phones nearby, and phones must pair before the ride." },
          { label: "AI use", value: "Claude for research, desk research and review." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="We listened first, then rode it ourselves">
        <p className="max-w-3xl">We started from a shared interest in cars and road safety, and our first ideas were hardware that never got built. Talking to riders narrowed it down to one moment: a rider getting separated from a touring group.</p>
        <Route label="Research timeline" stops={[
          {
            date: "23 Sep – 2 Oct",
            title: "Listening before building",
            body: <p>We interviewed 8 people: community leaders, a touring organizer, touring riders, a motorcycle vlogger, a lecturer and a journalist. One word kept coming up: touring.</p>,
            media: <Photo img={{ src: "/work/stride/research-call.webp", width: 1200, height: 539, alt: "Video call with four people: a touring rider and three members of the Stride team." }} caption="An online interview with a rider from a Bandung motorcycle brotherhood." />,
          },
          {
            date: "1 – 7 Oct",
            title: "Finding the real problem",
            body: (
              <>
                <p>We sorted what riders need against what goes wrong today. The gaps came down to three things:</p>
                <ul className="flex list-disc flex-col gap-1 pl-5">
                  <li>Talking depends on signal. WhatsApp calls drop and connections aren’t reliable.</li>
                  <li>Nobody knows a missing rider’s latest location, and the rider often doesn’t notice they fell behind.</li>
                  <li>Riders need information at a glance and hands-free. Opening the phone while riding is dangerous.</li>
                </ul>
              </>
            ),
            media: <Photo img={{ src: "/work/stride/research-whiteboard.webp", width: 2000, height: 960, alt: "Whiteboard with rider needs on the left, such as real-time positions and hands-free talking, and gaps on the right, such as depending on signal and not noticing you fell behind." }} caption="Needs on the left, gaps on the right, from our touring interviews." />,
          },
          {
            date: "9 Oct",
            title: "Riding it ourselves: Puncak",
            body: <p>Before designing a single screen, our team rode to Puncak, a mountain route near Bogor, to feel the problem first-hand.</p>,
            media: <Photo img={{ src: "/work/stride/puncak-ride.webp", width: 675, height: 1200, alt: "Selfie of a team member on a scooter, with other riders behind on a tree-lined road." }} caption="On the way up to Puncak." className="aspect-[4/3] object-[center_62%]" />,
          },
          {
            date: "19 Oct",
            title: "A touring organizer reviews our navigation",
            body: <p>Pak Raviq, a touring organizer, reviewed our early navigation. He flagged that the dark navy screen would be hard to read on a ride and that the buttons were too small to hit with gloves. That review shaped the first decision below.</p>,
          },
        ]} />
      </CaseSection>

      <CaseSection part="solution" title="Two decisions for riding with gloves on">
        <Decision
          title="Make navigation readable on a moving bike"
          chose="Turn instructions in their own space above the map, larger voice controls at the side, ETA and distance grouped in the trip sheet, and both Light and Dark Mode. Labels and icons back up color for key states."
          alternatives="The early dark navy screen, where the turn instruction and trip numbers shared one bottom card."
          why="Pak Raviq’s review: the navy screen would be hard to read on a ride, and small buttons are hard to hit with gloves."
          tradeoff="Two themes to design and check for contrast, and bigger controls cover more of the map."
        >
          <StrideBeforeAfter
            label="Navigation"
            before={[screen("navigation-before", "Early dark navy navigation with directions and trip numbers combined in the bottom panel.", 393, 852)]}
            after={[
              screen("navigation-dark", "Revised navigation in Dark Mode: turn instruction above the map, voice controls at the side, ETA below."),
              screen("navigation-light", "The same revised navigation in Light Mode."),
            ]}
            beforeNote="Early: the turn instruction and trip numbers competed inside the bottom card."
            afterNote="Shipped: turn instruction above the map, voice controls at the side, ETA and distance below, in Dark and Light Mode."
          />
        </Decision>
        <Decision
          title="Let the app notice when a rider is lost"
          chose="No manual alert presets. Stride detects when a rider leaves the route and shows the warning on the map without covering the turn directions; the group alert names that rider. For anything else, such as needing to stop, riders use the group call."
          alternatives="A Send alert menu with presets to pull over or ask for help: open the touring menu, choose Send alert, then pick a reason."
          why="Several taps with gloves while riding is too much, and a rider who fell behind often doesn’t know it yet, so the app has to notice for them."
          tradeoff="Riders have to speak to ask for a stop instead of tapping, and the automatic warning only covers leaving the route."
        >
          <StrideBeforeAfter
            label="Alerts"
            before={[screen("alert-before", "Early Send alert menu with options to pull over or ask for help.", 393, 852)]}
            after={[screen("alert-off-route", "Revised navigation with the message You’re off route below the map.")]}
            beforeNote="Early: asking the group to stop took three steps through the touring menu."
            afterNote="Shipped: the rider who leaves the route sees “You’re off route”, and the group sees who it is."
          />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="What we tested on the road">
        <Route label="Testing timeline" stops={[
          {
            date: "14 – 15 Nov",
            title: "BSD → Anyer: testing the hard moments",
            body: <p>8 of us, our team of 6 and 2 mentors, rode to the coast on 4 motorcycles with a car behind. Stride ran on 6 iPhones: one on each motorcycle and two in the car. We deliberately left the planned route, turned on Airplane Mode to cut the cellular connection, and took incoming phone calls.</p>,
            media: <Photo img={fieldPhoto} caption="The team at Anyer." className="aspect-[4/3] object-[center_40%]" />,
            extra: (
              <>
                <dl className="divide-y divide-white/20 rounded-3xl bg-[#0e254e] px-5 text-base text-white sm:px-6">
                  {observations.map(([scenario, result]) => (
                    <div key={scenario} className="py-3">
                      <dt className="font-bold">{scenario}</dt>
                      <dd className="mt-1 text-[#dcecff]">{result}</dd>
                    </div>
                  ))}
                </dl>
                <Photo img={{ src: "/work/stride/tour-history.webp", width: 920, height: 780, alt: "Stride tour card for Anyer Tour, 14 Nov 2026, completed: 172 km in 7 h 51 min, with the route from Tangerang to the Anyer coast on a map." }}
                  caption="Stride’s own record of the ride to Anyer: 172 km." />
              </>
            ),
          },
          {
            date: "22 Nov",
            title: "Sunday ride with BSD Bikers",
            body: <p>We joined a Sunday morning ride (Sunmori) with the BSD Bikers community, showed Stride to riders on the spot, and talked with 2 more people.</p>,
            media: <Photo img={{ src: "/work/stride/sunmori-demo.webp", width: 675, height: 1200, alt: "A rider in a red jersey looks at a phone on a café table while others from the community watch." }} caption="Showing Stride to riders at the Sunmori stop." className="aspect-[4/3] object-[center_72%]" />,
          },
          {
            date: "26 Nov",
            title: "Live on the App Store",
            body: <p>Eleven days after the Anyer test, Stride went public on the App Store.</p>,
            media: <AppStoreCard />,
            finish: true,
          },
        ]} />
        <div className="flex max-w-4xl flex-col gap-4">
          <h3 className="text-2xl font-bold tracking-tight">The launch film</h3>
          <StrideFilm />
        </div>
        <Evidence
          proven={[
            "The off-route alert, the offline prompt and the offline group call all worked on a 172 km ride with 6 iPhones.",
            "The enlarged controls worked with touchscreen gloves: riders could mute, deafen and open the trip sheet on the test ride.",
            "Offline mode drains the battery fast, because each phone keeps sending signal to the others.",
            "Testing found two bugs: an incoming phone call drops the rider from the group call, and removing a stop loses the distance ridden before it.",
            "A mentor who doesn’t ride as a hobby said, after trying it, that touring without talking would be boring, and not knowing where friends are makes you afraid of getting lost.",
          ]}
          assumed={[
            "How far apart riders can be before the offline call drops. It held so far, but we haven’t measured the range.",
            "How much battery offline mode uses per hour. We saw the drain but didn’t measure it.",
            "That the controls also work with regular gloves. We only tested touchscreen gloves.",
          ]}
        />
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Limitations</h3>
            <p className="mt-2">Our tests were small: one internal ride and one community meet-up. The research didn’t include women riders, and only one non-hobbyist, a mentor, tried the app.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">What I’d do next</h3>
            <p className="mt-2">Optimize battery use in offline mode, fix the two bugs, and test on a full community tour. Later, I’d explore a shared recap after the ride, where riders revisit the trip together.</p>
          </div>
        </div>
      </CaseSection>
    </div>
  );
}
