import Image from "next/image";
import { projectArtwork } from "@/content/project-artwork";
import type { Project } from "@/content/types";

const strideCardScreens = [
  { position: "left", src: "navigation-light", width: 402, height: 874, alt: "Live group positions on the Stride navigation map" },
  { position: "center", src: "offline-prompt", width: 302, height: 656, alt: "When the signal drops, Stride prompts riders to switch to offline mode and keep talking to the group" },
  { position: "right", src: "off-route", width: 402, height: 874, alt: "Stride warns that a rider is off route" },
] as const;

export function ProjectArtwork({
  project,
  small = false,
  detail = false,
}: {
  project: Project;
  small?: boolean;
  detail?: boolean;
}) {
  const images = projectArtwork(project);
  if (project.slug === "stride" && !detail) {
    return (
      <div className="stride-card-art">
        {strideCardScreens.map(({ position, src, width, height, alt }) => {
          const image = (
            <Image src={`/work/stride/${src}.webp`} alt={alt} width={width} height={height}
              sizes="(min-width: 768px) 150px, 25vw" className={position === "center" ? undefined : "stride-card-screen"} />
          );
          return (
            <div key={position} data-position={position} className="stride-card-phone">
              {position === "center" ? (
                // Silent loop: group rides, signal drops, offline prompt, voice resumes offline.
                <div className="stride-card-screen stride-live">
                  <div className="stride-live-clip">
                    {image}
                    <span aria-hidden="true" className="stride-live-eta" />
                    <span aria-hidden="true" className="stride-live-ring" />
                    <span aria-hidden="true" className="stride-live-signal"><i /><i /><i /><i /></span>
                    <span aria-hidden="true" className="stride-live-voice">
                      <span className="stride-live-bars"><i /><i /><i /><i /><i /></span>
                    </span>
                  </div>
                  <span aria-hidden="true" className="stride-live-prompt" />
                  <span aria-hidden="true" className="stride-live-back-online" />
                </div>
              ) : image}
            </div>
          );
        })}
      </div>
    );
  }
  if (project.slug === "stride") {
    const [tour, alert] = images;
    return (
      <div className="relative isolate grid aspect-[4/3] grid-cols-[0.42fr_1fr_0.8fr] grid-rows-[minmax(0,1fr)] items-center gap-[4%] rounded-[20px] bg-[#0e254e] px-[7%] py-[5%]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
          <div className="absolute -left-[8%] top-[58%] h-[58%] w-[120%] -rotate-12 border-y border-white/15 bg-[#204f9b]" />
        </div>
        <Image src="/work/stride/app-icon.webp" alt="Stride app icon" width={192} height={192} sizes="(min-width: 1024px) 80px, 56px" className="self-start rounded-[23%] shadow-lg" />
        {[alert, tour].map((shot, index) => (
          <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 1024px) 200px, 30vw"
            loading={detail ? "eager" : undefined} fetchPriority={detail && index === 0 ? "high" : undefined}
            className={`mx-auto w-auto max-w-full rounded-[9%] border-2 border-[#101827] object-contain shadow-xl sm:border-[3px] ${index === 0 ? "z-10 h-full" : "h-[80%] translate-y-[8%]"}`} />
        ))}
      </div>
    );
  }
  const pair = images.length > 1;
  const sizes = pair
    ? "(min-width: 1200px) 240px, (min-width: 1024px) 22vw, (min-width: 768px) 20vw, 42vw"
    : detail
      ? "(min-width: 1200px) 590px, (min-width: 1024px) 52vw, 90vw"
      : small
        ? "(min-width: 1152px) 300px, (min-width: 768px) 27vw, 88vw"
        : "(min-width: 1152px) 460px, (min-width: 768px) 44vw, 88vw";

  return (
    <div className="project-art" data-project={project.slug} data-accent={project.accent} data-pair={pair} data-detail={detail}>
      {images.map((img, index) => (
        <div key={img.src} className="project-art-item">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes={sizes}
            loading={detail ? "eager" : undefined}
            fetchPriority={detail && index === 0 ? "high" : undefined}
          />
        </div>
      ))}
    </div>
  );
}
