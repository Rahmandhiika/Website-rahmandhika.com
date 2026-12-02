import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { projectArtwork } from "@/content/project-artwork";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { DisplayTitle } from "@/components/DisplayTitle";
import { StoryCard } from "@/components/StoryCard";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { StrideCaseStudy } from "@/components/StrideCaseStudy";
import { RestMeCaseStudy } from "@/components/RestMeCaseStudy";
import { ChainGOCaseStudy } from "@/components/ChainGOCaseStudy";
import { MeanderCaseStudy } from "@/components/MeanderCaseStudy";
import { BadminKuyCaseStudy } from "@/components/BadminKuyCaseStudy";
import { TriVoiCaseStudy } from "@/components/TriVoiCaseStudy";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.title} · Rahmandhika`, description: p.oneLiner };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== project.slug).sort((a, b) => a.order - b.order);
  const heroShots = projectArtwork(project);
  const visuals = [project.cover, ...project.gallery].filter((img) => !heroShots.includes(img));
  const heroCaption = project.slug === "stride" ? "Off-route warning and group tour details" : heroShots[0].caption;
  const fieldPhoto = project.slug === "stride" ? project.gallery.find((img) => img.src.endsWith("/anyer.webp")) : undefined;

  return (
    <>
      <Nav />
      <ViewTransition enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
        exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12">
        <Link href="/#work" transitionTypes={["nav-back"]} className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:text-rust">← All work</Link>
        <header className="mt-5 grid items-center gap-7 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0 @container">
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
            <DisplayTitle
              text={project.title}
              shadow="yellow"
              as="h1"
              className={project.slug === "badminkuy"
                ? "whitespace-nowrap text-[min(13cqi,4.75rem)]"
                : "break-words text-[clamp(2.25rem,10vw,4.75rem)] lg:text-[clamp(3rem,5.7vw,4.75rem)]"}
            />
            </ViewTransition>
            <p className="mt-5 max-w-md text-[clamp(1.2rem,3vw,1.65rem)] leading-snug">{project.oneLiner}</p>
            <p className="mt-5 border-l-4 border-yellow pl-3">
              <span className="block font-bold">{project.chips.role}</span>
              <span className="text-sm text-muted">{project.footerRight}</span>
            </p>
            {project.appStoreUrl && (
              <a href={project.appStoreUrl} className="mt-5 inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-ink px-5 font-bold text-cream hover:bg-surface hover:text-ink">
                View on the App Store →
              </a>
            )}
            {project.slug === "restme" && (
              <a href="#restme-gameplay" className="mt-5 inline-flex min-h-11 items-center rounded-full border-2 border-ink bg-ink px-5 font-bold text-cream hover:bg-surface hover:text-ink">
                Watch gameplay ↓
              </a>
            )}
          </div>
          <figure className="min-w-0">
            <ProjectArtwork project={project} detail />
            {heroCaption && <figcaption className="mt-2 text-sm text-muted">{heroCaption}</figcaption>}
          </figure>
        </header>
        <StoryCard story={project.story} chips={project.chips} stats={project.stats} />
        {fieldPhoto && <StrideCaseStudy fieldPhoto={fieldPhoto} />}
        {project.slug === "restme" && <RestMeCaseStudy />}
        {project.slug === "chaingo" && <ChainGOCaseStudy overview={project.gallery[0]} />}
        {project.slug === "meander" && <MeanderCaseStudy comparison={project.gallery[0]} />}
        {project.slug === "badminkuy" && <BadminKuyCaseStudy comparison={project.gallery[0]} />}
        {project.slug === "trivoi" && <TriVoiCaseStudy animation={project.gallery[0]} />}
        {!fieldPhoto && project.slug !== "chaingo" && project.slug !== "meander" && project.slug !== "badminkuy" && project.slug !== "trivoi" && visuals.length > 0 && (
          <section aria-labelledby="project-visuals" className="mt-14 border-t border-ink/20 pt-8">
            <h2 id="project-visuals" className="mb-5 font-display text-2xl uppercase md:text-3xl">Project visuals</h2>
            <div className={visuals.length > 1 ? "grid gap-5 md:grid-cols-2" : "max-w-4xl"}>
              {visuals.map((img) => (
                <figure key={img.src} className={`project-evidence ${visuals.length === 1 ? "project-evidence--single" : ""}`}>
                  <div className="project-evidence-image">
                    <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1024px) 540px, 90vw" />
                  </div>
                  <figcaption className="min-w-0 text-lg font-bold">{img.caption ?? img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        <nav aria-label="More work" className="mt-14 border-t border-ink/20 pt-8">
          <h2 className="mb-6 font-display text-3xl uppercase">More work</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} transitionTypes={["nav-forward"]} className="inline-block rounded-full border-2 border-ink bg-surface px-5 py-2 font-bold hover:border-ink/40">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
