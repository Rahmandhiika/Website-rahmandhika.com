import { projects } from "./projects";

export const workFilters = ["All", "UI/UX", "Web", "iOS & Games"] as const;
export type WorkFilter = (typeof workFilters)[number];
type Category = Exclude<WorkFilter, "All">;

// Filters use the job titles Dika is applying for, so recruiters find their track fast.
const categories: Record<string, readonly Category[]> = {
  stride: ["UI/UX", "iOS & Games"],
  "cashier-system": ["UI/UX", "Web"],
  meander: ["UI/UX", "iOS & Games"],
  chaingo: ["UI/UX", "iOS & Games"],
  badminkuy: ["UI/UX", "iOS & Games"],
  restme: ["iOS & Games"],
  mazdu: ["iOS & Games"],
  trivoi: ["UI/UX", "iOS & Games"],
  "gym-front-desk": ["UI/UX", "Web"],
  k3mart: ["UI/UX"],
  mentoring: ["Web"],
};

export const workProjects = [...projects].sort((a, b) => a.order - b.order);

export function matchesFilter(slug: string, filter: WorkFilter) {
  return filter === "All" || (categories[slug]?.includes(filter) ?? false);
}
