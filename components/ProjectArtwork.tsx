import Image from "next/image";
import type { Img, Project } from "@/content/types";

export function ProjectArtwork({ project, small }: { project: Project; small: boolean }) {
  let primary: Img = project.cover;
  let inset: Img | undefined;

  switch (project.slug) {
    case "stride":
      [primary, inset] = project.gallery;
      break;
    case "chaingo":
      [, inset] = project.gallery;
      break;
    case "trivoi":
      [inset] = project.gallery;
      break;
    case "cashier-system":
      [primary] = project.gallery;
      break;
    case "mazdu":
      [, inset] = project.gallery;
      break;
  }

  const sizes = small
    ? "(min-width: 1152px) 300px, (min-width: 768px) 28vw, 90vw"
    : "(min-width: 1152px) 460px, (min-width: 768px) 45vw, 90vw";

  return (
    <div className="project-art" data-project={project.slug}>
      <div className="project-art-main">
        <Image src={primary.src} alt={primary.alt} fill sizes={sizes} />
      </div>
      {inset && (
        <div className="project-art-inset">
          <Image src={inset.src} alt="" fill sizes="(min-width: 768px) 150px, 30vw" />
        </div>
      )}
    </div>
  );
}
