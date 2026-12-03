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
    const { src, width, height, alt: offlineAlt } = strideCardScreens[1];
    const offline = { src: `/work/stride/${src}.webp`, width, height, alt: offlineAlt };
    // Case study hero: two iPhones on the group's route, the off-route alert lifting out of the front screen.
    return (
      <div className="stride-hero">
        <svg aria-hidden="true" viewBox="0 0 400 300" className="stride-hero-route">
          <path d="M-20 262 C70 250 110 196 196 214 S318 150 420 70" />
          <path d="M-20 262 C70 250 110 196 196 214 S318 150 420 70" />
        </svg>
        <Image src="/work/stride/app-icon.webp" alt="Stride app icon" width={192} height={192} sizes="(min-width: 1024px) 80px, 13vw" className="stride-hero-icon" />
        {([["left", offline], ["right", tour], ["front", alert]] as const).map(([position, shot]) => (
          <div key={shot.src} className="stride-hero-phone" data-phone={position}>
            <div className="relative">
              <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 1024px) 200px, 30vw"
                loading={detail ? "eager" : undefined} fetchPriority={detail && position === "front" ? "high" : undefined} className="stride-hero-screen" />
              <span aria-hidden="true" className="stride-hero-island" />
              {position === "front" && <span aria-hidden="true" className="stride-hero-pop" />}
            </div>
          </div>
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
