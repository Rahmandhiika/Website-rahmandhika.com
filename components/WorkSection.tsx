"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { matchesFilter, workFilters, workProjects, type WorkFilter } from "@/content/work";
import { ProjectCard } from "./ProjectCard";
import { ExpandableProject } from "./ExpandableProject";
import { Tilt } from "./Tilt";
import { Icon } from "./Icon";

export function WorkSection() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const all = filter === "All";
  const visible = workProjects.filter((project) => matchesFilter(project.slug, filter));
  const featured = all ? visible.filter((project) => project.featured) : visible;
  const more = all ? visible.filter((project) => !project.featured && !project.compact) : [];
  const rows = all ? visible.filter((project) => project.compact) : [];
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 md:px-12">
      <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Selected work</h2>
        <a
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-surface/80 px-4 text-sm font-bold backdrop-blur transition hover:border-ink/40 motion-safe:hover:-translate-y-0.5"
          href={site.portfolioHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="file" size={16} />
          Portfolio PDF
          <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
        </a>
      </div>
      <div role="group" aria-label="Filter projects" className="mb-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {workFilters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            aria-controls="work-projects"
            onClick={() => setFilter(option)}
            className="min-h-11 cursor-pointer rounded-full border border-ink/15 bg-surface px-4 py-2 font-bold transition-colors hover:border-ink/40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-cream"
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{visible.length} projects shown</p>
      <div id="work-projects">
        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((project) => project.slug === "stride"
            // Stride already spreads and lifts its phones on hover; a tilt on top would fight it.
            ? <ProjectCard key={project.slug} project={project} />
            : <Tilt key={project.slug}><ProjectCard project={project} /></Tilt>)}
        </div>
        {more.length > 0 && (
          <>
            <h3 className="reveal mb-5 mt-16 text-2xl font-bold tracking-tight">More projects</h3>
            <div className="grid items-start gap-5 md:grid-cols-2">
              {more.map((project) => <ExpandableProject key={project.slug} project={project} />)}
            </div>
          </>
        )}
        {rows.length > 0 && (
          <ul className="reveal mt-12 border-t border-ink/10">
            {rows.map((project) => (
              <li key={project.slug} className="border-b border-ink/10">
                <Link href={`/work/${project.slug}`} className="group grid gap-1 py-5 md:grid-cols-[200px_minmax(0,1fr)_auto] md:items-center md:gap-6">
                  <span className="text-muted">{project.chips.period}</span>
                  <span>
                    <span className="block text-lg font-bold group-hover:underline">{project.title}</span>
                    <span className="text-muted">{project.oneLiner}</span>
                  </span>
                  <Icon name="arrowRight" className="hidden transition-transform md:block motion-safe:group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
