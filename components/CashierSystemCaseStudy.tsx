import Image from "next/image";
import type { ReactNode } from "react";
import { CaseSection, Decision, Facts } from "./CaseStudyKit";
import { CashierWizardDemo } from "./CashierWizardDemo";

// Sources for every claim: docs/case-study/cashier-system/CASE-STUDY.md (private, gitignored).
// Client project under NDA: every visual here is drawn in code with made-up data.

const timeline = [
  ["Jul 2026", "Testing the first version", "Another developer set up the first version. I tested it and wrote down what broke and what the counter needed. Those notes became the first round of fixes."],
  ["Jul – Aug 2026", "Designing with the cashier", "I noted the cashier’s requests while designing, then tried each demo with them at the counter and adjusted the flow."],
  ["Early Sep 2026", "Live in both stores", "Both stores started recording real sales, purchases and stock in the app."],
  ["Oct – Dec 2026", "Tickets from the owner", "Requests came in as tickets: receipts, returns, invoices and a daily income print. I also took over fixes, tests and releases."],
] as const;

const insights = [
  ["What I learned", "The cashier needs one thing at a time, with big buttons that say what they do."],
  ["What I got wrong at first", "I counted revenue on the day of the sale. The owner counts it when the money arrives."],
] as const;

const proof = [
  "Live in both stores since early September 2026.",
  "By 1 December 2026, the system had recorded 2,900+ sales line items and listed 112 active products.",
  "Owner requests arrive as tickets, so each release follows how the stores actually work.",
  "The revenue report now matches the owner’s notebook.",
  "Every release passes 309 unit tests and 96 browser tests on a staging copy first.",
  "The same foundation now runs the client’s gym system, live since December 2026.",
];

// One frame for every decision visual, so they line up and read the same.
function Panel({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="min-w-0">
      <div className="rounded-2xl border border-ink/15 bg-cream p-4 sm:p-5">{children}</div>
      <figcaption className="px-1 pt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

// Made-up example: one credit sale, paid the following month.
function CashBasisMock() {
  const rows = [
    ["Old report", "Rp500.000", "–", false],
    ["Owner’s notebook", "–", "Rp500.000", true],
  ] as const;
  return (
    <Panel caption="Made-up numbers. The report now counts the money in the month it reaches the drawer, like the notebook.">
      <p className="font-bold">Taken on 28 Nov, paid on 3 Dec. Which month gets the money?</p>
      <table className="mt-4 w-full border-separate border-spacing-y-2 text-left text-base">
        <thead className="text-sm text-muted">
          <tr><th scope="col" className="font-normal" /><th scope="col" className="px-3 font-normal">November</th><th scope="col" className="px-3 font-normal">December</th></tr>
        </thead>
        <tbody>
          {rows.map(([label, nov, dec, chosen]) => (
            <tr key={label} className={chosen ? "bg-blue/10" : "bg-surface"}>
              <th scope="row" className={`rounded-l-xl border-y border-l py-3 pl-3 font-bold ${chosen ? "border-blue" : "border-ink/15"}`}>
                {label}{chosen && <span className="block text-sm font-normal text-blue-ink">The report follows this now</span>}
              </th>
              <td className={`border-y px-3 font-bold ${chosen ? "border-blue" : "border-ink/15"}`}>{nov}</td>
              <td className={`rounded-r-xl border-y border-r px-3 font-bold ${chosen ? "border-blue" : "border-ink/15"}`}>{dec}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function ReturnsMock() {
  const roles = [["Owner", true], ["Admin", true], ["Cashier", false]] as const;
  return (
    <Panel caption="Who sees the Return button on a past sale.">
      <p className="font-bold">Who can process a return?</p>
      <ul className="mt-4 flex flex-col gap-2 text-base">
        {roles.map(([role, allowed]) => (
          <li key={role} className="flex items-center justify-between gap-3 rounded-xl border border-ink/15 bg-surface px-3 py-3">
            <span className="font-bold">{role}</span>
            <span className={allowed ? "font-bold text-blue-ink" : "text-muted"}>{allowed ? "✓ Can return" : "Asks an admin"}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function CashierSystemCaseStudy() {
  return (
    <div>
      <CaseSection part="problem" title="Two stores, an older cashier, and numbers the owner couldn’t trust">
        <p className="max-w-3xl">
          A family grocery business with two stores kept sales and stock in a paper notebook. Their cashier is older and rarely uses apps. The owner couldn’t see what each store sold, had left on the shelf, or earned that day without adding it up by hand.
        </p>
        <Facts items={[
          { label: "My role", value: "UI design and front end, tested in person with the cashier. From October 2026 I also took over back-end fixes, tests and releases." },
          { label: "Team", value: "Me and one other developer, who set up the first version and the core data logic. The owner sends requests and decisions." },
          { label: "Timeline", value: "Jul 2026 – now. Live in both stores since early September 2026." },
          { label: "Constraints", value: "An older cashier, shop laptops and phones, one small server shared with a second system, and client data under NDA." },
        ]} />
        <figure className="grid items-center gap-6 rounded-3xl border border-ink/10 bg-surface p-3 md:grid-cols-2 md:p-6">
          <Image src="/work/cashier-system/system-overview.webp" width={885} height={866}
            alt="Diagram of how the cashier system works: three roles, web app, database, server, invoices, and login"
            sizes="(min-width: 1024px) 520px, 90vw" className="theme-light mx-auto h-auto w-full max-w-md rounded-[18px]" />
          <figcaption className="flex flex-col gap-5 px-2 pb-2 text-base md:px-0">
            <p className="text-sm font-bold uppercase tracking-wide text-blue-ink">Who uses it</p>
            {[["Owner", "Sees both stores, the reports and every account."], ["Admin", "Runs one store: purchases, stock, credit and returns."], ["Cashier", "Rings up sales and records expenses at the counter."]].map(([role, body]) => (
              <p key={role} className="border-l-4 border-blue pl-3"><span className="block text-lg font-bold">{role}</span>{body}</p>
            ))}
          </figcaption>
        </figure>
      </CaseSection>

      <CaseSection part="approach" title="Designing at the counter, not from a desk">
        <p className="max-w-3xl">
          One branch is near my home, so it became my test lab. I wrote down what the cashier asked for and brought every demo back to try with them before it went live.
        </p>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]">
          <ol className="flex flex-col gap-6 border-l-2 border-blue pl-6">
            {timeline.map(([date, title, body]) => (
              <li key={title}>
                <p className="text-sm font-bold text-blue-ink">{date}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-base sm:text-lg">{body}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-4 lg:sticky lg:top-28">
            {insights.map(([label, body]) => (
              <p key={label} className="rounded-3xl border border-ink/10 bg-surface p-5 text-base sm:p-6">
                <span className="block text-sm font-bold uppercase tracking-wide text-blue-ink">{label}</span>
                <span className="mt-2 block text-xl font-bold leading-snug">{body}</span>
              </p>
            ))}
          </div>
        </div>
      </CaseSection>

      <CaseSection part="solution" title="Three decisions built around the cashier and the notebook">
        <Decision
          title="Split long forms into short steps"
          chose="Sales, purchases and other long forms are split into steps by topic. The current step is always visible, and a “Check again” summary comes before Save."
          alternatives="One long form on a single screen, like a standard point-of-sale."
          why="The cashier is older and rarely uses apps, and I shaped the flow around what they asked for at demos. Each screen asks for less, and the summary catches mistakes before the sale is saved."
          tradeoff="More taps per sale. Forms with only one or two fields, like paying off a debt, stay on one screen, because steps there would only add taps."
        >
          <CashierWizardDemo />
        </Decision>
        <Decision
          title="Count revenue when the money arrives"
          chose="Revenue is paid sales plus credit payments on the day they are paid, minus refunds."
          alternatives="Revenue is the value of each sale on its sale date, which the app used first."
          why="The owner checks the app against the notebook. Sales paid later made the two disagree, and the owner raised it as a ticket."
          tradeoff="The home screen (profit from goods sold) and the report (cash in minus cash out) now show different numbers on purpose, and a month with unpaid credit looks smaller."
        >
          <CashBasisMock />
        </Decision>
        <Decision
          title="Limit returns to admins and the owner"
          chose="Admins and the owner process returns. Cashiers can’t."
          alternatives="Cashiers handle returns at the counter."
          why="The owner’s call. A return changes stock, credit and revenue at once, so a second person checks it."
          tradeoff="The cashier has to call an admin for every return."
        >
          <ReturnsMock />
        </Decision>
      </CaseSection>

      <CaseSection part="validation" title="Running daily in both stores">
        <div className="grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
          <figure className="flex flex-col justify-between gap-8 rounded-3xl bg-[#0b5fae] p-6 text-white md:p-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-white/80">What the owner told me</p>
              <p className="mt-3 text-2xl font-bold leading-snug md:text-3xl">Going digital made both stores much easier to track.</p>
            </div>
            <figcaption className="text-sm text-white/80">Paraphrased from a conversation with the owner.</figcaption>
          </figure>
          <div className="flex flex-col rounded-3xl border border-ink/10 bg-surface p-5 md:p-6">
            <h3 className="text-xl font-bold tracking-tight">What we know</h3>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-base">
              {proof.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-5 border-t border-ink/10 pt-4 text-base">
              <span className="font-bold">Next:</span> keep shipping the owner’s tickets, and ask the stores about items sold below cost that showed up in the data.
            </p>
          </div>
        </div>
      </CaseSection>
    </div>
  );
}
