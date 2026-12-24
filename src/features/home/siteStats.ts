import type { PostSummary } from "@/features/posts/types";
import type { LocalizedProject } from "@/features/projects/types";

export type SiteStat = { id: "projects" | "technologies" | "articles"; value: number };

// One or two lonely numbers say nothing: the row needs at least this many.
const MIN_STATS = 2;

/**
 * The numbers on the home page, counted from what is published, so they are
 * always true. A zero is left out; with too few numbers there is no row at all.
 */
export function getSiteStats(projects: LocalizedProject[], posts: PostSummary[]): SiteStat[] {
  const technologies = new Set(projects.flatMap((project) => project.technologies));

  const stats: SiteStat[] = [
    { id: "projects", value: projects.length },
    { id: "technologies", value: technologies.size },
    { id: "articles", value: posts.length },
  ];
  const filled = stats.filter((stat) => stat.value > 0);

  return filled.length >= MIN_STATS ? filled : [];
}
