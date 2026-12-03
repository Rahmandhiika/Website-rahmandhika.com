import type { ReactNode } from "react";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";

function ProcessFigure({ title, steps, caption }: {
  title: string;
  steps: string[];
  caption: string;
}) {
  return (
    <figure className="min-w-0 rounded-2xl border border-ink/15 bg-cream p-4 text-base sm:p-5">
      <p className="font-bold">{title}</p>
      <ol className="mt-3 flex flex-wrap gap-2">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2 rounded-xl border border-ink/15 bg-surface px-3 py-2">
            <span className="font-bold text-blue-ink">{index + 1}</span> {step}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

function WorkflowPanel({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="rounded-2xl border border-ink/15 bg-cream p-4 text-base sm:p-5">
      {children}
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function GymFrontDeskCaseStudy() {
  return (
    <>
      <CaseSection part="problem" title="Keeping arrivals moving across two shifts">
        <p className="max-w-3xl">
          Reception staff handled arrivals while checking who could train and who needed to register or renew.
          Familiarity with software varied across the morning and afternoon shifts, so each cashier needed to
          know what to do next while serving the person in front of them.
        </p>
        <Facts items={[
          { label: "My role", value: "On-site research, Figma design and front-end implementation. I also shipped selected back-end changes for check-in and purchasing." },
          { label: "Team", value: "Dimas built the initial back end and database, including the core membership, check-in and inventory logic." },
          { label: "Timeline", value: "Oct 2026 to present. Live since 1 December 2026." },
          { label: "Constraints", value: "Different levels of digital confidence across shifts, a USB scanner at the desk, and private client and member data." },
        ]} />
        <ProcessFigure title="One visit at the desk" steps={["Welcome the visitor", "Check membership", "Record entry"]} caption="The receptionist needs to establish eligibility before recording an arrival." />
      </CaseSection>

      <CaseSection part="approach" title="Start with a visit to the front desk">
        <p className="max-w-3xl">
          I visited the gym and spoke with reception staff who cover the morning and afternoon shifts.
          Both shifts needed an interface they could use without hunting through menus. While Dimas built
          the first version, I used those conversations and the project brief to design the front-desk flows in Figma.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <ProcessFigure title="Check-in flow" steps={["Scan the card or search", "Review the match", "Confirm entry"]} caption="A redrawn flow from the Figma check-in frame and its implementation spec." />
          <ProcessFigure title="Registration wireframe" steps={["Enter member details", "Choose a package", "Review and save"]} caption="A redrawn layout from the Figma registration frame and its form spec. The summary sits beside the form at desktop widths." />
        </div>
      </CaseSection>

      <CaseSection part="solution" title="One place to start and one place to review">
        <Decision
          title="Give scan and search the same starting point"
          chose="Use one lookup for a QR scan or a manual search. Ask the cashier to confirm the match before recording entry."
          alternatives="The Figma draft had a separate Scan Barcode action beside search."
          why="The USB scanner sends keystrokes followed by Enter. The existing lookup could accept that input and still work when a member arrived without a card."
          tradeoff="The field needs to communicate that it accepts both inputs. A manual search can still require choosing among matches."
        >
          <WorkflowPanel caption="Both paths reach the same confirmation before attendance is saved.">
            <div className="grid grid-cols-2 gap-2 text-center font-bold">
              <span className="rounded-xl border border-ink/15 bg-surface px-2 py-3">Scan QR card</span>
              <span className="rounded-xl border border-ink/15 bg-surface px-2 py-3">Search member</span>
            </div>
            <p className="my-2 text-center text-blue-ink" aria-hidden="true">↓</p>
            <p className="rounded-xl bg-blue/10 px-3 py-3 text-center font-bold text-blue-ink">Confirm the match and record entry</p>
          </WorkflowPanel>
        </Decision>
        <Decision
          title="Keep registration and review on one page"
          chose="Put member details, package selection and payment on one form, with the summary visible before saving."
          alternatives="Keep the original step-by-step registration wizard and its separate review step."
          why="At the desk, a cashier can correct an entry and review the updated summary without stepping back through the form."
          tradeoff="A single page shows more fields at once. Grouping the fields keeps them scannable, and on narrow screens the summary follows the inputs."
        >
          <WorkflowPanel caption="Portfolio reconstruction of the form and summary, using example labels.">
            <div className="grid gap-2 sm:grid-cols-[1.2fr_1fr]">
              <div className="rounded-xl border border-ink/15 bg-surface p-3">
                <p className="font-bold">New member</p>
                <ul className="mt-2 space-y-2 text-sm text-muted">
                  <li>Member details</li><li>Package and start date</li><li>Payment method</li>
                </ul>
              </div>
              <div className="rounded-xl border border-blue/25 bg-blue/10 p-3">
                <p className="font-bold text-blue-ink">Review registration</p>
                <p className="mt-2 text-sm">Check package, dates and payment before saving.</p>
              </div>
            </div>
          </WorkflowPanel>
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="Shipped and checked in the browser">
        <ProcessFigure title="What the browser check covered" steps={["Send a simulated scan", "Confirm entry", "Check attendance"]} caption="The team tested scanner-style input and checked attendance with test records." />
        <Evidence
          proven={[
            "The gym went live on 1 December 2026.",
            "The team checked membership and attendance flows in the browser, including scanner input simulated as keystrokes.",
            "The registration check covered required fields, saving a member and generating the QR card.",
          ]}
          assumed={[
            "The shared lookup and one-page registration were designed to reduce interruptions at the desk. Time saved and changes in error rates have yet to be measured.",
          ]}
        />
        <p className="max-w-3xl">A follow-up check would time a check-in and a registration on both shifts using the scanner at the desk.</p>
      </CaseSection>
    </>
  );
}
