import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CaseSection, Decision, Evidence, Facts } from "@/components/CaseStudyKit";

export const metadata: Metadata = { title: "Case study template", robots: { index: false } };

// Living reference for project chats (docs/CASE-STUDY-GUIDE.md); never served in production.
export default function CaseStudyTemplate() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Case study template</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">Placeholder copy. Each project chat replaces it in its own CaseStudy component.</p>

        <CaseSection part="problem" title="Who has the problem, what happens, and what it costs them">
          <p>One paragraph on the problem only. No feature or solution names yet.</p>
          <Facts items={[
            { label: "My role", value: "What I owned, and what the team owned" },
            { label: "Team", value: "Size and roles" },
            { label: "Timeline", value: "Dates or duration" },
            { label: "Constraints", value: "Time, technical, data, or platform limits" },
          ]} />
        </CaseSection>

        <CaseSection part="approach" title="What we learned before designing">
          <p>Research method and how many people. Key insights. Assumptions at the start.</p>
          <p>Process artifacts go here, before any final UI: interview notes, sketches, wireframes, flows.</p>
        </CaseSection>

        <CaseSection part="solution" title="The key decisions behind the design">
          <Decision
            title="Decision 1"
            chose="What was chosen"
            alternatives="What else was considered"
            why="The reason, tied to a user need or constraint"
            tradeoff="What this choice gives up"
          >
            <div className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-ink/25 text-sm text-muted">Supporting screen or artifact</div>
          </Decision>
          <Decision title="Decision 2" chose="…" alternatives="…" why="…" tradeoff="…" />
        </CaseSection>

        <CaseSection part="validation" title="What the evidence says, and what comes next">
          <Evidence
            proven={["Test result, user feedback, release, or a measured number"]}
            assumed={["Something we believe but have not tested yet"]}
          />
          <p>Limitations and next steps.</p>
        </CaseSection>
      </main>
      <Footer />
    </>
  );
}
