import Image from "next/image";
import type { Img } from "@/content/types";

const earlyDashboard = {
  src: "/work/chaingo/dashboard-before.webp",
  width: 1024,
  height: 959,
  alt: "Early ChainGO dashboard combining the shipment list, crates, sensor readings, and truck map on one screen",
};

const phoneScreens = [
  { name: "assignment", title: "Accept an assignment", note: "Review the pickup, destination, and schedule before accepting the job.", alt: "Incoming shipment screen with pickup and destination details and a Terima tugas button" },
  { name: "departure", title: "Confirm departure", note: "See which crates are detected and which are still waiting for a signal.", alt: "Departure screen listing four detected crates and one waiting for a signal" },
  { name: "alerts", title: "Respond to alerts", note: "See the affected crate, the sensor reading, and what to check. Mark the alert as handled.", alt: "In-transit screen with crate alerts for temperature, humidity, and ethylene and Sudah ditangani buttons" },
];

const prototypePhotos = [
  { name: "iot-cargo", title: "Cargo compartment unit", note: "The prototype unit designed for the rear cargo compartment.", alt: "Wired sensor components mounted inside a clear enclosure" },
  { name: "iot-simulation", title: "Simulated cargo setup", note: "We placed the cargo unit with mangoes in an insulated container to simulate the setup.", alt: "Prototype sensor unit beside mangoes inside an insulated container, with a second unit outside" },
  { name: "iot-cab", title: "Front cab unit", note: "The second unit was designed for the front cab shared by the driver and truck assistant.", alt: "Clear prototype enclosure with mounted components and a GPS antenna beside it" },
];

export function ChainGOCaseStudy({ overview }: { overview: Img }) {
  return (
    <div className="mt-14 space-y-12 sm:space-y-16">
      <section id="chaingo-design" aria-labelledby="chaingo-design-title" className="scroll-mt-28 border-t border-ink/20 pt-8">
        <h2 id="chaingo-design-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
          Which shipment needs attention?
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          My first design put the shipment list, crate layout, sensor readings, and truck map on the same screen. After getting feedback to study data visualization, I redesigned the dashboard around the admin’s first decision: which shipment should I check?
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[
            { image: earlyDashboard, title: "Early dashboard", note: "The overview and truck detail competed for attention on one screen." },
            { image: overview, title: "Revised overview", note: "The home screen brings urgent alerts and active shipments forward. Crate readings live in the shipment detail." },
          ].map(({ image, title, note }) => (
            <figure key={image.src} className="flex min-w-0 flex-col rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
              <a href={image.src} aria-label={`Open full-size image: ${title}`} className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream hover:bg-yellow/20 focus-visible:outline-2 focus-visible:outline-ink">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1200px) 540px, (min-width: 768px) 44vw, 90vw" className="object-contain p-2 sm:p-3" />
              </a>
              <figcaption className="px-1 pb-1 pt-3">
                <p className="font-bold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section aria-labelledby="chaingo-crate-title" className="border-t border-ink/20 pt-8">
        <h2 id="chaingo-crate-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
          Which crate should the admin check?
        </h2>
        <div className="mt-4 grid max-w-5xl gap-4 text-lg leading-relaxed md:grid-cols-2 md:gap-10">
          <p>I paired color with a ripeness label and an estimate of days remaining. In the example above, the red card marks KRT-03 as overripe with three days left. The admin can open a crate to inspect its temperature, humidity, and ethylene readings.</p>
          <p>In our team demo, a logistics admin could send instructions from the Mac dashboard to a truck assistant’s phone. The original demo backend is now offline.</p>
        </div>
      </section>
      <section id="chaingo-hardware" aria-labelledby="chaingo-hardware-title" className="scroll-mt-28 border-t border-ink/20 pt-8">
        <h2 id="chaingo-hardware-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
          Designing the hardware for the truck
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          I designed the physical IoT units, arranged the components inside each enclosure, and secured them in place. One unit was intended for the cargo compartment and the other for the front cab.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {prototypePhotos.map(({ name, title, note, alt }) => (
            <figure key={name} className="min-w-0 rounded-3xl border border-ink/15 bg-surface p-3 sm:p-4">
              <a href={`/work/chaingo/${name}.webp`} aria-label={`Open full-size photo: ${title}`} className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-cream focus-visible:outline-2 focus-visible:outline-ink">
                <Image src={`/work/chaingo/${name}.webp`} alt={alt} fill sizes="(min-width: 1200px) 360px, (min-width: 640px) 30vw, 85vw" className="object-contain" />
              </a>
              <figcaption className="mt-3">
                <p className="font-bold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="chaingo-ios" aria-labelledby="chaingo-ios-title" className="scroll-mt-28 border-t border-ink/20 pt-8">
        <h2 id="chaingo-ios-title" className="font-display text-2xl uppercase leading-tight sm:text-3xl">
          On the truck assistant’s iPhone
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          Our team designed a companion iPhone flow for the truck assistant to accept an assignment, check the crates before departure, and respond to alerts in transit.
        </p>
        <ol className="mt-6 grid gap-5 sm:grid-cols-3">
          {phoneScreens.map(({ name, title, note, alt }) => (
            <li key={name} className="min-w-0">
              <figure className="h-full rounded-3xl border border-ink/15 bg-surface p-4">
                <Image src={`/work/chaingo/ios-${name}.webp`} alt={alt} width={402} height={874} sizes="(min-width: 640px) 220px, 70vw" className="mx-auto h-auto w-full max-w-[220px] rounded-xl border border-ink/15" />
                <figcaption className="mt-4">
                  <p className="font-bold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
