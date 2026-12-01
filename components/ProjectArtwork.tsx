import Image from "next/image";
import { projectArtwork } from "@/content/project-artwork";
import type { Project } from "@/content/types";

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
