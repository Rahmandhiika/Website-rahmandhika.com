import type { Project } from "@/content/types";
import { Icon } from "./Icon";
import { ProjectArtwork } from "./ProjectArtwork";

const prototypeUrl = "https://www.figma.com/proto/D0PxA2UtgnRcL93m5UOydW/K3MART-Project?page-id=0%3A1&node-id=15-2821&p=f&viewport=8462%2C234%2C0.33&t=8MBboEzCcrJaFxUf-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=15%3A2819";

export function K3MartCardPreview({ project }: { project: Project }) {
  return (
    <div className="flex flex-col items-end gap-2.5">
      <div className="w-full">
        <ProjectArtwork project={project} />
      </div>
      <a
        href={prototypeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-cream motion-safe:transition-colors hover:bg-blue-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Try the prototype <Icon name="arrowUpRight" size={16} />
      </a>
    </div>
  );
}
