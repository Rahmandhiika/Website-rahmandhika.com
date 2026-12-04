"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition } from "react";
import type { Project } from "@/content/types";
import { Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";

const appIcons = new Set(["badminkuy", "chaingo", "k3mart", "mazdu", "meander", "restme", "stride", "trivoi"]);

export function ExpandableProject({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const toggled = useRef(false);
  const expandButton = useRef<HTMLButtonElement>(null);
  const minimizeButton = useRef<HTMLButtonElement>(null);
  const id = `mini-${project.slug}`;

  // Keep keyboard focus on the control that replaced the one just pressed.
  useEffect(() => {
    if (!toggled.current) return;
    (open ? minimizeButton : expandButton).current?.focus();
  }, [open]);

  function toggle() {
    toggled.current = true;
    setOpen(!open);
  }

  if (open) {
    return (
      <div className="preview-swap flex flex-col gap-3">
        <button ref={minimizeButton} type="button" onClick={toggle} aria-expanded="true" aria-controls={`card-${project.slug}`}
          className="ml-auto inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/15 bg-surface/80 px-4 text-sm font-bold backdrop-blur transition hover:border-ink/40">
          <Icon name="chevronUp" size={16} /> Minimize {project.title}
        </button>
        <ProjectCard project={project} />
      </div>
    );
  }

  return (
    <article aria-labelledby={id}
      className="reveal group relative flex items-start gap-4 md:items-center rounded-[28px] border border-ink/10 bg-surface p-4 shadow-[0_8px_24px_rgba(22,24,29,0.05)] transition hover:border-ink/25 motion-safe:hover:-translate-y-0.5 md:p-5">
      {appIcons.has(project.slug) ? (
        <Image src={`/work/${project.slug}/app-icon.webp`} alt={`${project.title} app icon`} width={64} height={64} className="shrink-0 rounded-2xl border border-ink/15" />
      ) : (
        <Image src={project.cover.src} alt={project.cover.alt} width={64} height={64} className="h-16 w-16 shrink-0 rounded-2xl border border-ink/15 object-cover" />
      )}
      <div className="min-w-0 flex-1">
        <h3 id={id} className="font-display font-extrabold tracking-[-0.02em] text-xl leading-tight">
          <button ref={expandButton} type="button" onClick={toggle} aria-expanded="false" aria-describedby={`${id}-hint`}
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-blue">
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none"><span className="inline-block">{project.title}</span></ViewTransition>
          </button>
        </h3>
        <p className="mt-1.5 text-sm font-bold uppercase tracking-wide text-rust">{project.subtitle}</p>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{project.oneLiner}</p>
        <Link href={`/work/${project.slug}`} transitionTypes={["nav-forward"]} className="relative z-10 mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-bold underline-offset-4 hover:underline md:min-h-0">
          Read case study <Icon name="arrowRight" size={14} />
        </Link>
      </div>
      <span id={`${id}-hint`} className="sr-only">Expand to see the {project.title} preview</span>
      <span aria-hidden="true" className="flex shrink-0 flex-col items-center gap-1">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-ink/5 transition group-hover:bg-ink group-hover:text-cream">
          <Icon name="chevronDown" size={18} />
        </span>
        <span className="text-xs font-bold text-muted transition group-hover:text-ink">Preview</span>
      </span>
    </article>
  );
}
