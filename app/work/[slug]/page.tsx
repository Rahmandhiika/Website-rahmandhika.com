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
import { Icon } from "@/components/Icon";
import { StoryCard } from "@/components/StoryCard";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { StrideCaseStudy } from "@/components/StrideCaseStudy";
import { RestMeCaseStudy } from "@/components/RestMeCaseStudy";
import { ChainGOCaseStudy } from "@/components/ChainGOCaseStudy";
import { MazDuCaseStudy } from "@/components/MazDuCaseStudy";
import { MeanderCaseStudy } from "@/components/MeanderCaseStudy";
import { BadminKuyCaseStudy } from "@/components/BadminKuyCaseStudy";
import { TriVoiCaseStudy } from "@/components/TriVoiCaseStudy";
import { CashierSystemCaseStudy } from "@/components/CashierSystemCaseStudy";
import { GymFrontDeskCaseStudy } from "@/components/GymFrontDeskCaseStudy";
import { K3MartCaseStudy } from "@/components/K3MartCaseStudy";
import { MentoringCaseStudy } from "@/components/MentoringCaseStudy";

type Props = { params: Promise<{ slug: string }> };

// Every slug is prerendered by generateStaticParams, so blocking on params costs nothing here.
export const instant = false;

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
  const heroCaption = project.slug === "stride" ? "Offline prompt, off-route warning and group tour details" : heroShots[0].caption;
  const fieldPhoto = project.slug === "stride" ? project.gallery.find((img) => img.src.endsWith("/anyer.webp")) : undefined;

  return (
    <>
      <Nav />
      <ViewTransition enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
        exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
      <main className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12">
        <Link href="/#work" transitionTypes={["nav-back"]} className="group inline-flex min-h-11 items-center gap-2 font-bold hover:text-blue-ink"><Icon name="arrowLeft" size={16} className="transition-transform motion-safe:group-hover:-translate-x-1" />All work</Link>
        <header className="mt-5 grid items-center gap-7 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0 @container">
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
            <DisplayTitle
              text={project.title}
              as="h1"
              className={project.slug === "badminkuy" || project.slug === "mentoring"
                ? "whitespace-nowrap text-[min(13cqi,4.75rem)]"
                : "break-words text-[clamp(2.25rem,10vw,4.75rem)] lg:text-[clamp(3rem,5.7vw,4.75rem)]"}
            />
            </ViewTransition>
            <p className="mt-5 max-w-md text-[clamp(1.2rem,3vw,1.65rem)] leading-snug">{project.oneLiner}</p>
            <p className="mt-5 border-l-4 border-blue pl-3">
              <span className="block font-bold">{project.chips.role}</span>
              <span className="text-sm text-muted">{project.footerRight}</span>
            </p>
            {project.appStoreUrl && (
              <a href={project.appStoreUrl} className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-cream shadow-[0_8px_20px_rgba(22,24,29,0.2)] transition hover:bg-blue motion-safe:hover:-translate-y-0.5">
                View on the App Store <Icon name="arrowUpRight" size={16} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </a>
            )}
            {project.slug === "restme" && (
              <a href="#restme-gameplay" className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-cream shadow-[0_8px_20px_rgba(22,24,29,0.2)] transition hover:bg-blue motion-safe:hover:-translate-y-0.5">
                Watch gameplay <Icon name="chevronDown" size={16} className="transition-transform motion-safe:group-hover:translate-y-0.5" />
              </a>
            )}
            {project.slug === "cashier-system" && (
              <a href="#cashier-sales-demo" className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-cream shadow-[0_8px_20px_rgba(22,24,29,0.2)] transition hover:bg-blue motion-safe:hover:-translate-y-0.5">
                Try the sales demo <Icon name="chevronDown" size={16} className="transition-transform motion-safe:group-hover:translate-y-0.5" />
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
        {project.slug === "chaingo" && <ChainGOCaseStudy />}
        {project.slug === "mazdu" && <MazDuCaseStudy />}
        {project.slug === "meander" && <MeanderCaseStudy />}
        {project.slug === "badminkuy" && <BadminKuyCaseStudy comparison={project.gallery[0]} />}
        {project.slug === "trivoi" && <TriVoiCaseStudy animation={project.gallery[0]} />}
        {project.slug === "cashier-system" && <CashierSystemCaseStudy />}
        {project.slug === "gym-front-desk" && <GymFrontDeskCaseStudy />}
        {project.slug === "k3mart" && <K3MartCaseStudy />}
        {project.slug === "mentoring" && <MentoringCaseStudy />}
        {project.placeholder && (
          <section aria-labelledby="coming-soon" className="reveal mt-16 rounded-3xl border border-dashed border-ink/25 bg-surface px-6 py-10 text-center">
            <h2 id="coming-soon" className="text-3xl font-bold tracking-tight md:text-4xl">Case study coming soon</h2>
            <p className="mx-auto mt-3 max-w-prose text-lg text-muted">I&apos;m writing up the problem, process and decisions behind {project.title}. Meanwhile, explore my other work below.</p>
          </section>
        )}
        {!fieldPhoto && project.slug !== "chaingo" && project.slug !== "meander" && project.slug !== "badminkuy" && project.slug !== "trivoi" && project.slug !== "mazdu" && visuals.length > 0 && (
          <section aria-labelledby="project-visuals" className="reveal mt-16 border-t border-ink/10 pt-10">
            <h2 id="project-visuals" className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">Project visuals</h2>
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
        <nav aria-label="More work" className="mt-16 border-t border-ink/10 pt-10">
          <h2 className="mb-6 text-3xl font-bold tracking-tight">More work</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center rounded-full border border-ink/15 bg-surface px-5 font-bold transition hover:border-ink/40 motion-safe:hover:-translate-y-0.5">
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
