import Image from "next/image";
import type { Img } from "@/content/types";

const navigation = [
  {
    src: "navigation-before",
    width: 393,
    height: 852,
    label: "Early navigation",
    alt: "Original dark Stride navigation with a combined directions and trip summary panel.",
    detail: "The turn instruction and trip numbers competed inside the bottom card.",
  },
  {
    src: "navigation-dark",
    width: 402,
    height: 874,
    label: "Revised · Dark Mode",
    alt: "Revised dark Stride navigation with the turn instruction above the map, voice controls at the side, and ETA below.",
    detail: "Turn instruction above the map, voice controls at the side, ETA and distance below.",
  },
  {
    src: "navigation-light",
    width: 402,
    height: 874,
    label: "Revised · Light Mode",
    alt: "The same revised navigation layout in Light Mode.",
    detail: "The same layout in a lighter palette, with icons and text identifying key controls.",
  },
] as const;

const alerts = [
  {
    src: "alert-before",
    width: 393,
    height: 852,
    label: "Early · Manual request",
    alt: "Early Stride Send alert menu with options to pull over or ask for help.",
    detail: "A request to pull over took several steps: open the touring menu, choose Send alert, then select a reason.",
  },
  {
    src: "alert-off-route",
    width: 402,
    height: 874,
    label: "Revised · Automatic warning",
    alt: "Revised Stride navigation showing the message You're off route below the map.",
    detail: "Stride shows “You’re off route” to the rider who leaves the route. The alert for the group identifies that rider by name.",
  },
] as const;

const observations = [
  ["Rider leaves the route", "The off-route alert appeared on the test iPhones."],
  ["Cellular connection is turned off", "The app prompted riders to switch to offline mode."],
  ["Motorcyclists try the group call", "Riders on motorcycles could use the call without a cellular connection during the test."],
] as const;

const sectionClass = "scroll-mt-28 border-t border-ink/20 pt-8 sm:pt-10";
const headingClass = "font-display text-2xl uppercase leading-tight sm:text-3xl";

function ScreenComparison({ screens }: { screens: readonly (typeof navigation[number] | typeof alerts[number])[] }) {
  const columns = screens.length === 3 ? "sm:grid-cols-[0.86fr_1fr_1fr]" : "sm:grid-cols-[0.9fr_1.1fr]";

  return (
    <div className={`mt-7 grid grid-cols-2 gap-3 rounded-[26px] bg-[#dcecff] p-2 sm:gap-4 sm:p-4 ${columns}`}>
      {screens.map((screen) => (
        <figure
          key={screen.src}
          className={`flex min-w-0 flex-col rounded-3xl border border-ink/15 bg-surface p-2 sm:p-4 ${screen.src === "navigation-light" ? "col-span-2 max-sm:grid max-sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] max-sm:items-center max-sm:gap-3 sm:col-span-1" : ""}`}
        >
          <a href={`/work/stride/${screen.src}.webp`} aria-label={`Open full-size screen: ${screen.label}`} className={`grid h-[clamp(12rem,56vw,17rem)] grid-rows-[minmax(0,1fr)] place-items-center rounded-[18px] px-2 py-2 focus-visible:outline-2 focus-visible:outline-ink sm:h-96 sm:px-3 sm:py-4 lg:h-[29rem] ${screen.src.endsWith("before") ? "bg-cream" : "bg-[#0e254e]"}`}>
            <Image
              src={`/work/stride/${screen.src}.webp`}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes="(min-width: 1024px) 200px, (min-width: 640px) 165px, 140px"
              className="h-full w-auto max-w-full rounded-xl border border-ink/20 object-contain"
            />
          </a>
          <figcaption className="px-1 pb-1 pt-3 sm:pt-4">
            <p className="text-sm font-bold sm:text-base">{screen.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{screen.detail}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function StrideCaseStudy({ fieldPhoto }: { fieldPhoto: Img }) {
  return (
    <div className="mt-12 space-y-12 sm:space-y-16">
      <nav aria-label="In this case study" className="flex flex-wrap gap-x-5 gap-y-2 border-y border-ink/20 py-2 text-sm font-bold">
        <a href="#stride-navigation" className="inline-flex min-h-11 items-center underline underline-offset-4">Navigation</a>
        <a href="#stride-alerts" className="inline-flex min-h-11 items-center underline underline-offset-4">Alerts</a>
        <a href="#stride-field-test" className="inline-flex min-h-11 items-center underline underline-offset-4">Field test</a>
      </nav>
      <section id="stride-navigation" aria-labelledby="stride-navigation-title" className="scroll-mt-28">
        <h2 id="stride-navigation-title" className={headingClass}>Designing from a rider’s point of view</h2>
        <div className="mt-4 grid max-w-5xl gap-4 text-lg leading-relaxed md:grid-cols-2 md:gap-10">
          <p>I was responsible for the UI and design system, working with teammates who also contributed to the design. When touring organizer Pak Raviq reviewed our early navigation, he flagged two things: the dark navy screen would be hard to read on a ride, and the small buttons would be difficult to hit with gloves.</p>
          <p>I gave turn directions their own space, grouped trip numbers in the trip sheet, and brought the audio controls together. I enlarged the controls and compared contrast across Light and Dark Mode. Labels and icons help distinguish key states alongside color.</p>
        </div>
        <ScreenComparison screens={navigation} />
      </section>
      <section id="stride-alerts" aria-labelledby="stride-alerts-title" className={sectionClass}>
        <h2 id="stride-alerts-title" className={headingClass}>Bring warnings onto the map</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">I simplified how riders communicate during a trip. We removed manual presets for stopping and asking for help, leaving riders the group call to explain what they need. When Stride detects that someone is off route, the warning appears on the map without covering the turn directions.</p>
        <ScreenComparison screens={alerts} />
      </section>
      <section id="stride-field-test" aria-labelledby="stride-field-test-title" className={sectionClass}>
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.64fr)] lg:items-start lg:gap-12">
          <div>
            <h2 id="stride-field-test-title" className={headingClass}>What we tested on the road</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">On our BSD–Anyer ride, we deliberately left the planned route and used Airplane Mode to test a loss of cellular connection. Here’s what we observed on the iPhones we tested.</p>
            <dl className="mt-6 divide-y divide-white/20 rounded-3xl bg-[#0e254e] px-5 text-white sm:px-6">
              {observations.map(([scenario, result]) => (
                <div key={scenario} className="py-4">
                  <dt className="font-bold">{scenario}</dt>
                  <dd className="mt-1 text-[#dcecff]">{result}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="mx-auto w-full max-w-sm rounded-3xl border border-ink/15 bg-surface p-3">
            <Image
              src={fieldPhoto.src}
              alt={fieldPhoto.alt}
              width={fieldPhoto.width}
              height={fieldPhoto.height}
              sizes="(min-width: 640px) 360px, 85vw"
              className="aspect-[4/5] w-full rounded-[18px] object-cover object-[center_65%]"
            />
            <figcaption className="px-2 pb-1 pt-3 text-sm text-muted">The Stride team on the BSD–Anyer test ride.</figcaption>
          </figure>
        </div>
      </section>
      <section aria-labelledby="stride-next-title" className="theme-light rounded-3xl border border-ink/15 bg-[#c6e7ff] p-6 sm:p-8">
        <h2 id="stride-next-title" className={headingClass}>What I’d explore next</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">I’d explore post-ride gamification through a shared recap. Once they arrive, riders could revisit the trip and celebrate milestones they reached together.</p>
      </section>
    </div>
  );
}
