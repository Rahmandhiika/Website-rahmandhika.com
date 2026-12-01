import { projects } from "./projects";

export const workFilters = ["All", "Product Design", "Games", "Engineering"] as const;
export type WorkFilter = (typeof workFilters)[number];
type Category = Exclude<WorkFilter, "All">;

const categories: Record<string, readonly Category[]> = {
  stride: ["Product Design"],
  restme: ["Games", "Engineering"],
  chaingo: ["Product Design", "Engineering"],
  meander: ["Product Design"],
  badminkuy: ["Product Design", "Engineering"],
  trivoi: ["Product Design"],
  "cashier-system": ["Product Design", "Engineering"],
  mazdu: ["Games", "Engineering"],
  mentoring: ["Engineering"],
};

export const workProjects = [...projects].sort((a, b) => a.order - b.order);

export function matchesFilter(slug: string, filter: WorkFilter) {
  return filter === "All" || (categories[slug]?.includes(filter) ?? false);
}
