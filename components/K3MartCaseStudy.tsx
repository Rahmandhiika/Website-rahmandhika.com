import Image from "next/image";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { Icon } from "./Icon";

const prototypeUrl = "https://www.figma.com/proto/D0PxA2UtgnRcL93m5UOydW/K3MART-Project?page-id=0%3A1&node-id=15-2821&p=f&viewport=8462%2C234%2C0.33&t=8MBboEzCcrJaFxUf-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=15%3A2819";

const webSketches = [
  {
    src: "/work/k3mart/web-sketch-split.webp",
    alt: "Early desktop sketch placing two groups of controls side by side below the payment area",
    caption: "Split layout. Both groups stay in view.",
  },
  {
    src: "/work/k3mart/web-sketch-stacked.webp",
    alt: "Alternative desktop sketch stacking the same two groups below the payment area",
    caption: "Stacked layout. The first group has more horizontal space.",
  },
];

export function K3MartCaseStudy() {
  return (
    <>
      <CaseSection part="problem" title="Shopping K3Mart on a phone">
        <p className="max-w-3xl">
          For our Coding Studio Bootcamp final project, we had to find a retail experience with room for a better interface.
          We found that K3Mart had no dedicated mobile app in 2024. We chose shoppers looking for Korean groceries as our
          intended audience and explored how they could go from browsing to checking an order on their phones.
        </p>
        <Facts items={[
          { label: "My role", value: "UI/UX Designer. I made wireframes, high-fidelity screens and interaction flows for web and mobile." },
          { label: "Team", value: "Three bootcamp participants. We researched K3Mart and developed the design concept together." },
          { label: "Timeline and tools", value: "About six weeks in 2024, using Figma." },
          { label: "Scope", value: "A bootcamp design proposal and prototype. The project ended at mentor review." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="Start with the retailer and its existing identity">
        <p className="max-w-3xl">
          We looked into K3Mart’s company background and visual identity before choosing a direction.
          I mapped four parts of the mobile shopping journey in Figma: browsing, cart, checkout and order tracking.
          The surviving web sketches show how the team explored the same desktop area with two different layouts.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {webSketches.map((sketch) => (
            <figure key={sketch.src} className="min-w-0 overflow-hidden rounded-2xl border border-ink/15 bg-surface">
              <Image src={sketch.src} alt={sketch.alt} width={984} height={780} sizes="(min-width: 768px) 45vw, 90vw" />
              <figcaption className="px-4 py-3 text-sm text-muted">{sketch.caption} Example records are masked.</figcaption>
            </figure>
          ))}
        </div>
      </CaseSection>

      <CaseSection part="solution" title="Carry the brand into a shopping flow">
        <Decision
          title="Keep K3Mart’s three brand colors"
          chose="I proposed keeping K3Mart’s teal, pink and yellow in the prototype."
          alternatives="The team also discussed using a different palette."
          why="Those three colors were already part of the retailer’s identity. Keeping them gave the proposed app a visual connection to the stores."
          tradeoff="Using several bright colors creates more foreground and background combinations to check. Small labels and actions need separate contrast checks."
        >
          <figure className="grid justify-items-center gap-2">
            <Image src="/work/k3mart/app-icon.webp" alt="K3Mart wordmark across teal, pink and yellow stripes" width={192} height={192} className="rounded-2xl border border-ink/15" />
            <figcaption className="text-sm text-muted">Wordmark from the original splash screen.</figcaption>
          </figure>
        </Decision>
        <Decision
          title="Give the completed order its own detail screen"
          chose="The mobile prototype has a dedicated order-detail screen after checkout."
          alternatives="A confirmation page could have shown only a short purchase summary. This is a retrospective comparison based on the surviving screens."
          why="A dedicated screen gives the shopper one place to review the items and get back to the order when they need an update."
          tradeoff="The extra screen adds another navigation step. Status and the next available action need to be easy to find when the shopper returns."
        >
          <ol aria-label="Mobile shopping flow" className="grid gap-2 text-base">
            {["Browse groceries", "Review cart", "Check out", "Follow the order"].map((step) => (
              <li key={step} className="rounded-xl border border-ink/15 bg-cream px-4 py-2">{step}</li>
            ))}
          </ol>
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="What the mentor review could tell us">
        <Evidence
          proven={[
            "The team presented the design and prototype for a Coding Studio Bootcamp mentor review.",
            "The work covered web and mobile. The mobile prototype covered browsing, cart, checkout and order tracking.",
          ]}
          assumed={[
            "The effect on shoppers’ ability to find groceries and follow orders remains unmeasured. The project ended at the design and prototype stage, and I have no documented shopper test results.",
          ]}
        />
        <div className="flex flex-col gap-4 rounded-3xl bg-[#0f7f6a] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <Image src="/work/k3mart/app-icon.webp" alt="K3Mart wordmark" width={192} height={192} sizes="64px" className="size-16 rounded-[22%] bg-white" />
            <div>
              <p className="text-xl font-bold tracking-tight">Try the prototype</p>
              <p className="text-sm text-[#d4f5ec]">The mobile Figma prototype, from the welcome screen to order history.</p>
            </div>
          </div>
          <a href={prototypeUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-[#0f7f6a] transition hover:bg-[#fde68a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Open in Figma
            <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </a>
        </div>
        <p className="max-w-3xl">
          My recollection is that some color combinations needed better contrast, though I no longer have the review notes.
          I’d check the contrast of text and controls before asking shoppers to find a product, check out and locate their order status.
        </p>
      </CaseSection>
    </>
  );
}
