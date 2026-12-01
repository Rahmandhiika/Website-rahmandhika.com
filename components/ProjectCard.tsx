import Link from "next/link";
import type { Accent, Project } from "@/content/types";
import { ChipRow } from "./ChipRow";
import { ProjectArtwork } from "./ProjectArtwork";

export const accentBg: Record<Accent, string> = {
  blue: "bg-blue",
  yellow: "bg-yellow",
  orange: "bg-orange",
  green: "bg-[#1f6b45]",
};

export function ProjectCard({ project, size = "large" }: { project: Project; size?: "large" | "small" }) {
  const id = `card-${project.slug}`;
  const large = size === "large";
  return (
    <article aria-labelledby={id} className="group">
      <Link href={`/work/${project.slug}`} className="flex h-full flex-col gap-5 rounded-[32px] border-2 border-ink bg-white p-4 transition-transform motion-safe:hover:-translate-y-1 md:p-5">
        <ProjectArtwork project={project} small={!large} />
        <div className="flex flex-col gap-3">
          <h3 id={id} className={`font-display uppercase leading-none ${large ? "text-3xl md:text-4xl" : "text-2xl"}`}>
            {project.title}
          </h3>
          <p className="text-sm font-bold uppercase tracking-wide text-rust">{project.subtitle}</p>
          <p className="leading-relaxed">{project.oneLiner}</p>
          <ChipRow chips={project.chips} />
        </div>
      </Link>
    </article>
  );
}
