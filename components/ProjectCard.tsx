import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/types";
import { ChipRow } from "./ChipRow";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectCard({ project, size = "large" }: { project: Project; size?: "large" | "small" }) {
  const id = `card-${project.slug}`;
  const large = size === "large";
  return (
    <article aria-labelledby={id} className="group">
      <Link href={`/work/${project.slug}`} className={`project-card-link flex h-full flex-col gap-5 rounded-[32px] border-2 border-ink bg-white p-4 transition-transform md:p-5 ${project.slug === "stride" ? "motion-safe:hover:-translate-y-px" : "motion-safe:hover:-translate-y-1"}`}>
        <ProjectArtwork project={project} small={!large} />
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {project.slug === "stride" && <Image src="/work/stride/app-icon.webp" alt="Stride app icon" width={52} height={52} className="shrink-0 rounded-xl border border-ink/15" />}
            <div>
              <h3 id={id} className={`font-display uppercase leading-none ${large ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                {project.title}
              </h3>
              <p className={`${project.slug === "stride" ? "mt-2" : "mt-3"} text-sm font-bold uppercase tracking-wide text-rust`}>{project.subtitle}</p>
            </div>
          </div>
          <p className="leading-relaxed">{project.oneLiner}</p>
          <ChipRow chips={project.chips} />
        </div>
      </Link>
    </article>
  );
}
