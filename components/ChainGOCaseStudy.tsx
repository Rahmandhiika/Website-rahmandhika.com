import Image from "next/image";
import type { ReactNode } from "react";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { ChainGOBeforeAfter } from "./ChainGOBeforeAfter";

// Sources for every claim: TarIoT/case-study/CASE-STUDY.md (team Miro board, Figma, mid-review deck, repos, Dika's answers).
// The partner's name is withheld; screens were re-exported from Figma with it replaced.
const screen = (name: string, width: number, height: number, alt: string) => ({ src: `/work/chaingo/${name}.webp`, width, height, alt });

const concept = screen("concept-0730", 1512, 1086, "Early concept: three truck cards showing temperature, humidity and a three-hour temperature trend, marked critical, warning and safe");
const firstHiFi = screen("home-first-hifi", 1512, 1415, "First hi-fi dashboard with truck tabs, crate counts, a grid of ten crates, sensor meters and a map, all on one screen");
const overview = screen("home", 1512, 982, "Revised home screen leading with the crate that runs out first, 13 days left, its cause, and a button to open its truck");
const detail = screen("shipment", 1512, 1534, "Shipment detail with crates labelled by ripeness and days left: 13, 5 and 3 days, the last in red as overripe");

const notes = [
  "Show every active truck at once. Critical ones rise to the top, not sorted by time.",
  "Put “last updated” next to every temperature and humidity reading.",
  "Tell the admin when the gateway is down. No alert might mean no data, not safe.",
  "Warnings stay on the HQ dashboard, so the driver doesn’t panic at every alert.",
  "Critical alerts go to the crew’s phone and HQ at the same time.",
  "When the crew taps “OK, understood”, HQ sees it.",
];

const hardware = [
  { name: "iot-cargo", title: "Crate unit", note: "Temperature, humidity and gas sensors, wired and secured in a clear case.", alt: "Wired sensor components mounted inside a clear enclosure" },
  { name: "iot-cab", title: "Cab unit", note: "The master unit with its GPS antenna. It sends the readings to the server.", alt: "Clear prototype enclosure with mounted components and a GPS antenna beside it" },
  { name: "iot-simulation", title: "Test with real mangoes", note: "We placed the crate unit with mangoes in an insulated container to simulate the cargo area.", alt: "Prototype sensor unit beside mangoes inside an insulated container, with the cab unit outside" },
];

const phone = [
  { name: "assignment", title: "Accept the job", alt: "Incoming job screen with the pickup, destination, departure time and an accept button" },
  { name: "departure", title: "Check every crate is detected", alt: "Before-departure screen listing four detected crates and one still waiting for a signal" },
  { name: "alerts", title: "Handle alerts on the road", alt: "In-transit screen with temperature, humidity and gas alerts, each with what to check and a handled button" },
];

const rowClass = "grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-start md:gap-8";
type Stop = { date: string; title: string; body: ReactNode; media?: ReactNode; finish?: boolean };

// Same route line as the Stride and Meander case studies (CSS .stride-route).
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
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 480px, (min-width: 768px) 44vw, 90vw" className="w-full rounded-[18px] border border-ink/10" />
      </a>
      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

function Notes() {
  return (
    <figure className="theme-light min-w-0 rounded-3xl bg-[#efe6cf] p-3 sm:p-4">
      <ul aria-label="My notes from 30 July" className="grid grid-cols-2 gap-2">
        {notes.map((note, index) => (
          <li key={note} className={`rounded-md bg-[#fff3a6] p-3 text-sm leading-snug text-[#2b2615] shadow-[0_3px_6px_rgb(60_50_10/18%)] ${index % 2 ? "sm:translate-y-2" : ""}`}>{note}</li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-[#5a5038]">My notes on the team board, 30 Jul, translated from Indonesian.</figcaption>
    </figure>
  );
}

export function ChainGOCaseStudy() {
  return (
    <div>
      <CaseSection part="problem" title="Spoiled mangoes were only found at the store">
        <p className="max-w-3xl">
          Our partner, a fruit distributor, couldn’t see how its mangoes were holding up inside the truck. Damage only surfaced when
          the crates reached the store: too late to act, and with no data on why. The partner’s own brief put the loss between
          distribution and retail at about 10%.
        </p>
        <Facts items={[
          { label: "My role", value: "Product Designer. I designed the macOS dashboard from wireframe to revision, designed and assembled the two IoT units, and helped build reusable SwiftUI components." },
          { label: "Team", value: "Six at Apple Developer Academy, split across IoT, backend, macOS and iOS." },
          { label: "Timeline", value: "Jul – Aug 2026, about 20 days." },
          { label: "Users", value: "The logistics admin at HQ, and the driver and truck assistant on the road." },
          { label: "What we built", value: "Two ESP32 sensor units for the truck, a Mac dashboard in SwiftUI, and an iPhone app with a Live Activity for the truck assistant." },
          { label: "Constraints", value: "About 20 days, low-cost sensors, and hardware that wasn’t ready while the apps were built. The team made a dummy API that replays readings." },
        ]} />
        <p className="text-sm text-muted">Partner details are kept private. Happy to walk through the full story in an interview.</p>
      </CaseSection>

      <CaseSection part="approach" title="From the partner’s brief to one question: which crate first?">
        <Route label="Research timeline" stops={[
          {
            date: "The brief",
            title: "What the partner told us",
            body: (
              <>
                <p>We sent our questions to the partner. Its own couriers drive the trucks, the driver and truck assistant set the cooler temperature, and the focus was mangoes.</p>
                <p>Our persona was the logistics manager at HQ. One sticky note on our board summed him up: “I don’t know why retail rejects our products.” He also had no reliable record of how the fruit fared on the road.</p>
              </>
            ),
          },
          {
            date: "Sensors",
            title: "What a cheap sensor can really tell us",
            body: (
              <>
                <p>Ripening mangoes give off ethylene, but the low-cost MQ-3 gas sensor reads alcohol. Papers we found report that its reading rises as mangoes ripen, so the team used it as a ripening signal and estimated shelf life on the server.</p>
                <p>We also looked up safe ranges. The app targets 10–13 °C and 85–95% humidity.</p>
              </>
            ),
          },
          {
            date: "30 Jul",
            title: "My notes before the first screen",
            body: (
              <>
                <p>Before drawing, I wrote down what the admin needs from a screen like this. I sketched it on paper and turned the sketch into a quick hi-fi mock-up that showed each truck’s temperature, humidity and trend.</p>
                <p>Then I drew the wireframe. Each truck card now led with days left, with the raw readings in small type.</p>
              </>
            ),
            media: <Notes />,
          },
          {
            date: "Mid review",
            title: "“Study data visualization”",
            body: (
              <>
                <p>My first hi-fi put truck tabs, crate counts, a grid of ten crates, sensor meters and the map on one screen, all at the same weight.</p>
                <p>At the review, a mentor told me to study data visualization. The decisions below came out of that.</p>
              </>
            ),
            media: (
              <Artifact src="/work/chaingo/wireframe.webp" width={1512} height={982}
                alt="Lo-fi wireframe of the dashboard: four counters and three truck cards, each with days left and small temperature, humidity and gas readings"
                caption="My wireframe: every truck card leads with days left." />
            ),
            finish: true,
          },
        ]} />
      </CaseSection>

      <CaseSection part="solution" title="Three decisions, from crate to truck">
        <Decision
          title="Lead with days left, not raw readings"
          chose="Each crate’s temperature, humidity and gas readings become one number: days of shelf life left, with a ripeness label and color. The raw readings sit one click deeper, as meters with the safe range marked."
          alternatives="My 30 Jul concept: temperature and humidity on every truck card, with a three-hour trend line."
          why="The admin’s question is what to check or unload first. Three readings with three safe ranges have to be decoded; a day count and a word don’t. The color always comes with a label, so it doesn’t rely on color alone."
          tradeoff="The estimate is only as good as our model, which we never checked against real deliveries."
        >
          <ChainGOBeforeAfter label="Crate status" before={concept} after={{ ...detail, position: "bottom" }}
            beforeNote="My 30 Jul concept: raw temperature and humidity on every card."
            afterNote="Each crate leads with days left and a ripeness label: 13, 5 and 3 days." />
        </Decision>
        <div id="chaingo-design" className="scroll-mt-28">
          <Decision
            title="Put the most urgent shipment first"
            chose="The home screen opens on the crate that runs out first across all trucks, the cause, and a button to open its truck. Below it: the ripeness of every crate in one bar, the trucks on the road, and the latest alerts. Crate detail moved to the shipment page."
            alternatives="My first hi-fi, which put every truck, crate, meter and the map on one screen at the same weight."
            why="After the mentor’s feedback, I saw that the admin had to scan five areas to find the problem. My 30 Jul notes already said critical trucks should rise to the top."
            tradeoff="Only one shipment gets the spotlight. A second urgent one waits in the alert list."
          >
            <ChainGOBeforeAfter label="Home screen" before={firstHiFi} after={overview}
              beforeNote="Truck tabs, crate counts, a crate grid, meters and the map, all at the same weight."
              afterNote="One urgent crate leads the screen, with its cause and a button to open the truck." />
          </Decision>
        </div>
        <div id="chaingo-hardware" className="scroll-mt-28">
          <Decision
            title="Split the hardware into a crate unit and a cab unit"
            chose="A sensor unit rides with the crates and reads temperature, humidity and gas. A master unit in the cab adds GPS and sends everything to the server. I designed both enclosures, arranged the parts and secured them."
            alternatives="One box in the cargo area doing everything. We also looked at LoRa for the link, which Indonesian rules limit to a 1% duty cycle."
            why="The two units talk directly over ESP-NOW, so only the cab unit needs a connection to the internet."
            tradeoff="More devices to power and pair before each trip. That’s why the iPhone flow checks that every crate is detected before departure."
          >
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {hardware.map(({ name, title, note, alt }) => (
                <li key={name}>
                  <figure className="h-full rounded-2xl border border-ink/15 bg-cream p-2">
                    <a href={`/work/chaingo/${name}.webp`} aria-label={`Open full-size photo: ${title}`} className="relative block aspect-[4/3] overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-ink">
                      <Image src={`/work/chaingo/${name}.webp`} alt={alt} fill sizes="(min-width: 1280px) 180px, (min-width: 640px) 30vw, 85vw" className="object-cover" />
                    </a>
                    <figcaption className="px-1 pt-2">
                      <p className="text-sm font-bold">{title}</p>
                      <p className="mt-0.5 text-sm leading-snug text-muted">{note}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Decision>
        </div>
        <section id="chaingo-ios" aria-labelledby="chaingo-ios-title" className="scroll-mt-28 rounded-3xl border border-ink/10 bg-surface p-5 md:p-7">
          <h3 id="chaingo-ios-title" className="text-2xl font-bold tracking-tight">On the truck assistant’s iPhone</h3>
          <p className="mt-2 max-w-3xl text-base">Our team designed the iPhone flow: accept the job, check that every crate is detected, then handle alerts on the road.</p>
          <ol className="mt-5 grid grid-cols-3 gap-3 sm:gap-5">
            {phone.map(({ name, title, alt }, index) => (
              <li key={name} className="min-w-0">
                <figure>
                  <Image src={`/work/chaingo/iphone-${name}.webp`} alt={alt} width={402} height={874} sizes="(min-width: 640px) 220px, 30vw" className="mx-auto h-auto w-full max-w-[220px] rounded-xl border border-ink/15" />
                  <figcaption className="mt-2 text-center text-sm font-bold leading-snug"><span className="text-muted">{index + 1}. </span>{title}</figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>
      </CaseSection>

      <CaseSection part="validation" title="What we showed, and what we never got to test">
        <Evidence
          proven={[
            "A mentor’s feedback at our review led to the urgent-first home screen.",
            "We ran the crate unit with real mangoes in an insulated container.",
            "At the project exhibition we demoed it end to end, from sensor to Mac dashboard and iPhone alert. The partner came to see it.",
          ]}
          assumed={[
            "That days left is accurate. The gas sensor reads alcohol, not ethylene, and our model came from papers, not from the partner’s mangoes.",
            "That an urgent-first home screen helps admins act sooner. We never tested it with the partner’s admins.",
          ]}
        />
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Limitations</h3>
            <p className="mt-2">The units never rode on a real delivery. My idea to keep warnings on the Mac and send only critical alerts to the phone didn’t make it into the build: the iPhone shows both. The demo backend is now offline.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">What I’d do next</h3>
            <p className="mt-2">Ride along on a real delivery and log the readings next to what the store accepts or rejects, to check the days-left model. Then watch an admin use the home screen during a live delivery.</p>
          </div>
        </div>
      </CaseSection>
    </div>
  );
}
