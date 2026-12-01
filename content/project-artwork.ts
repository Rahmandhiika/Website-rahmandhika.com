import type { Project } from "./types";

export function projectArtwork(project: Project) {
  const [first, second] = project.gallery;
  switch (project.slug) {
    case "stride":
      return [project.cover, first];
    case "cashier-system":
      return [first];
    case "mazdu":
      return [project.cover, second];
    default:
      return [project.cover];
  }
}
