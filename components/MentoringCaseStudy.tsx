import Image from "next/image";
import { CaseSection, Decision, Evidence, Facts } from "./CaseStudyKit";
import { Icon } from "./Icon";

const repoUrl = "https://github.com/Rahmandhiika/LnT-Final-Project";

// Read from the Toko Meksiko repo: routes/web.php and database/migrations.
const briefScope = [
  { area: "Accounts", detail: "Register, log in, and an admin role checked by middleware" },
  { area: "Catalog", detail: "Products in categories, with price, stock and an image" },
  { area: "Cart and checkout", detail: "Add to cart, check out to an invoice with address and postal code" },
  { area: "Invoices", detail: "Line items saved per order, downloadable as a PDF by the owner or an admin" },
  { area: "Admin", detail: "Create, edit and delete products and categories" },
];

const certificates = [
  {
    src: "/work/mentoring/praetorian-36.webp",
    alt: "BNCC certificate of appreciation for training the Back-End Development class of 2024/2025",
    caption: "Praetorian 36, Back-End Development, 2024/2025.",
  },
  {
    src: "/work/mentoring/praetorian-37.webp",
    alt: "BNCC certificate of completion for training the Back-End Development class of 2025/2026",
    caption: "Praetorian 37, Back-End Development, 2025/2026.",
  },
  {
    src: "/work/mentoring/bslc-mentor.webp",
    alt: "BSLC certificate of appreciation as a mentor for the odd semester of 2024/2025, graded Excellent",
    caption: "BSLC UI/UX mentor, odd semester 2024/2025, graded Excellent.",
  },
];

const meetingRhythm = ["Live-code the week’s piece", "Learners build it on their own project", "Check the week’s target", "1:1 help for anyone stuck", "Deploy the finished site"];

export function MentoringCaseStudy() {
  return (
    <>
      <CaseSection part="problem" title="First-time back-end learners who had to ship a live website">
        <p className="max-w-3xl">
          BNCC is the computer club at BINUS University. In its Learning and Training program, I taught the back-end track,
          where students learned Laravel. Most of my learners had never built a back end before, and the course ended with a graduation
          project: a working website, deployed online. Understanding routes and models in class is not the same as putting a
          full website online on your own.
        </p>
        <Facts items={[
          { label: "My role", value: "Back-End Development Mentor. I taught the classes, wrote a final-project brief and helped learners one-on-one." },
          { label: "Learners", value: "36 learners in 5 classes. Batch 36 had 2 classes of 6, Batch 37 had 3 classes of 8." },
          { label: "Timeline", value: "Sep 2024 to Apr 2026, two batches, taught remotely." },
          { label: "Stack taught", value: "Laravel, REST APIs and Eloquent ORM." },
        ]} />
      </CaseSection>

      <CaseSection part="approach" title="Make the finish line concrete, then break it into weeks">
        <p className="max-w-3xl">
          I worked backwards from the graduation project. If learners could see a finished website that used everything the
          course covered, each meeting could build one piece of it. I used four things together: live coding in class, a
          finished example to compare against, a small target every week, and one-on-one help for anyone who fell behind.
        </p>
        <ol aria-label="How each week ran" className="grid gap-2 text-base sm:grid-cols-5">
          {meetingRhythm.map((step, index) => (
            <li key={step} className="flex gap-3 rounded-xl border border-ink/15 bg-surface px-4 py-3 sm:flex-col sm:gap-1">
              <span className="font-bold text-blue-ink">{String(index + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection part="solution" title="A brief I could build myself, and a weekly rhythm">
        <Decision
          title="Write a realistic shop brief and build it first"
          chose="I wrote the brief for Toko Meksiko, an inventory and ordering website for a small shop, and built it myself in Laravel. It was chosen as Batch 36’s official final project."
          alternatives="Learners could pick their own topics, or the class could use a smaller exercise such as a single CRUD page. This comparison is how I think about it now, not a documented review."
          why="One brief covered every topic in the course: accounts and roles, related tables, a cart, checkout and an admin area. Building it myself first proved it could be finished in the time learners had, and gave them a working reference."
          tradeoff="A shared brief leaves less room for learners’ own ideas, and a reference build makes copying easy. Learners still had to build and deploy their own version."
        >
          <ul aria-label="What the Toko Meksiko brief covered" className="grid gap-2 text-base">
            {briefScope.map((item) => (
              <li key={item.area} className="rounded-xl border border-ink/15 bg-cream px-4 py-2">
                <span className="font-bold">{item.area}.</span> {item.detail}
              </li>
            ))}
          </ul>
        </Decision>
        <Decision
          title="Set a target every week and help one-on-one"
          chose="Each meeting had one small target that moved learners closer to the finished website. I live-coded it first, then helped anyone who was stuck one-on-one."
          alternatives="Teach all the theory first and collect the projects at the end."
          why="With a weekly target, I could see who was falling behind while there was still time to catch up, instead of finding out at the deadline."
          tradeoff="One-on-one help takes a lot of mentor time, and with classes of 6 to 8 it only works because the classes are small."
        />
      </CaseSection>

      <CaseSection part="validation" title="Every learner shipped">
        <Evidence
          proven={[
            "All 36 learners across both batches built and deployed a website as their graduation project.",
            "BNCC chose my Toko Meksiko brief as Batch 36’s official final project.",
            "BNCC certified me as a Back-End Development mentor for both batches. BSLC, another BINUS learning community, graded my UI/UX mentoring in the 2024/2025 odd semester as Excellent.",
          ]}
          assumed={[
            "I can’t say how much each technique contributed on its own. I didn’t compare classes or survey learners about which part helped most.",
          ]}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {certificates.map((cert) => (
            <figure key={cert.src} className="min-w-0 overflow-hidden rounded-2xl border border-ink/15 bg-surface">
              <Image src={cert.src} alt={cert.alt} width={1000} height={711} sizes="(min-width: 768px) 30vw, 90vw" className="w-full" />
              <figcaption className="px-4 py-3 text-sm text-muted">{cert.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-sm text-muted">Student ID numbers and signatures are blurred.</p>
        <div className="flex flex-col gap-4 rounded-3xl bg-ink p-5 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xl font-bold tracking-tight">See the reference build</p>
            <p className="text-sm text-cream/75">The Toko Meksiko source code in Laravel, on GitHub.</p>
          </div>
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-cream px-6 font-bold text-ink transition hover:bg-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream">
            View on GitHub
            <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </a>
        </div>
        <p className="max-w-3xl">
          Next time, I’d ask learners a few short questions at the end of each batch, so I’d know which parts of the routine
          helped them most.
        </p>
      </CaseSection>
    </>
  );
}
