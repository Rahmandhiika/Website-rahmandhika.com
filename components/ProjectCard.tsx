import Link from "next/link";
import { ViewTransition } from "react";
import Image from "next/image";
import type { Project } from "@/content/types";
import { ChipRow } from "./ChipRow";
import { ProjectArtwork } from "./ProjectArtwork";
import { RestMeCardPreview } from "./RestMeCardPreview";
import { StrideCardPreview } from "./StrideCardPreview";
import { ChainGOCardPreview } from "./ChainGOCardPreview";
import { MeanderCardPreview } from "./MeanderCardPreview";
import { BadminKuyCardPreview } from "./BadminKuyCardPreview";
import { TriVoiCardPreview } from "./TriVoiCardPreview";
import { K3MartCardPreview } from "./K3MartCardPreview";
import { MazDuCardPreview } from "./MazDuCardPreview";

export function ProjectCard({ project, size = "large" }: { project: Project; size?: "large" | "small" }) {
  const id = `card-${project.slug}`;
  const large = size === "large";
  const restMe = project.slug === "restme";
  const meander = project.slug === "meander";
  const chainGo = project.slug === "chaingo";
  const badminKuy = project.slug === "badminkuy";
  const triVoi = project.slug === "trivoi";
  const stride = project.slug === "stride";
  const mazdu = project.slug === "mazdu";
  const interactive = restMe || stride || meander || chainGo || badminKuy || triVoi || mazdu;
  const k3mart = project.slug === "k3mart";
  const hasIcon = interactive || k3mart;
  const cardStyle = "flex h-full flex-col gap-5 rounded-[32px] border border-ink/10 bg-surface p-4 shadow-[0_8px_24px_rgba(22,24,29,0.05)] md:p-5";
  const details = (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        {hasIcon && <Image src={`/work/${project.slug}/app-icon.webp`} alt={`${project.title} app icon`} width={52} height={52} className="shrink-0 rounded-xl border border-ink/15" />}
        <div className="min-w-0">
          <h3 id={id} className={`font-display uppercase leading-none ${large ? "text-[26px] sm:text-3xl md:text-4xl" : "text-2xl"}`}>
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none"><span className="inline-block">{project.title}</span></ViewTransition>
          </h3>
          <p className={`${hasIcon ? "mt-2" : "mt-3"} text-sm font-bold uppercase tracking-wide text-rust`}>{project.subtitle}</p>
        </div>
      </div>
      <p className="leading-relaxed">{project.oneLiner}</p>
      {project.stats.length > 0 && <dl className="grid grid-cols-3 gap-3 border-y border-ink/10 py-3">
        {project.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-snug text-muted">{s.label}</dt>
            <dd className="text-xl font-bold tracking-tight">{s.value}</dd>
          </div>
        ))}
      </dl>}
      <ChipRow chips={project.chips} />
    </div>
  );
  return (
    <article aria-labelledby={id} className="reveal group h-full">
      {interactive || k3mart ? (
        <div className={`${restMe ? "restme-card" : ""} ${cardStyle} hover:[&_h3]:underline`}>
          {k3mart ? <K3MartCardPreview project={project} /> : (
            <div className="theme-light contents">{restMe ? <RestMeCardPreview /> : stride ? <StrideCardPreview /> : meander ? <MeanderCardPreview /> : chainGo ? <ChainGOCardPreview /> : badminKuy ? <BadminKuyCardPreview /> : mazdu ? <MazDuCardPreview /> : <TriVoiCardPreview />}</div>
          )}
          <Link href={`/work/${project.slug}`} transitionTypes={["nav-forward"]} className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink focus-visible:[&_h3]:underline">
            {details}
          </Link>
        </div>
      ) : (
        <Link href={`/work/${project.slug}`} transitionTypes={["nav-forward"]} className={`project-card-link ${cardStyle} hover:[&_h3]:underline focus-visible:[&_h3]:underline`}>
          <ProjectArtwork project={project} small={!large} />
          {details}
        </Link>
      )}
    </article>
  );
}
