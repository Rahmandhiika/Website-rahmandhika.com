"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { matchesFilter, workFilters, workProjects, type WorkFilter } from "@/content/work";
import { DisplayTitle } from "./DisplayTitle";
import { ProjectCard } from "./ProjectCard";

export function WorkSection() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const all = filter === "All";
  const visible = workProjects.filter((project) => matchesFilter(project.slug, filter));
  const featured = all ? visible.filter((project) => project.featured) : visible;
  const more = all ? visible.filter((project) => !project.featured) : [];
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 md:px-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <DisplayTitle text="Selected work" shadow="yellow" className="text-5xl md:text-7xl" />
        <a
          className="font-bold underline decoration-2 underline-offset-4 hover:text-blue"
          href={site.portfolioHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          View portfolio PDF ↗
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
            className="min-h-11 cursor-pointer rounded-full border-2 border-ink bg-white px-4 py-2 font-bold hover:bg-yellow aria-pressed:bg-ink aria-pressed:text-white"
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{visible.length} projects shown</p>
      <div id="work-projects">
        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
        {more.length > 0 && (
          <>
            <h3 className="mb-5 mt-12 font-display text-xl uppercase">More work</h3>
            <div className="grid gap-6 md:grid-cols-3">
              {more.map((project) => <ProjectCard key={project.slug} project={project} size="small" />)}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
