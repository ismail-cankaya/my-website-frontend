import { describe, expect, it } from "vitest";

import type { PostSummary } from "@/features/posts/types";
import type { LocalizedProject } from "@/features/projects/types";

import { getSiteStats } from "./siteStats";

const project = (...technologies: string[]) => ({ technologies }) as LocalizedProject;
const post = {} as PostSummary;

describe("getSiteStats", () => {
  it("counts projects, posts and each technology once", () => {
    const stats = getSiteStats([project("Go", "Flutter"), project("Go", "Python")], [post]);

    expect(stats).toEqual([
      { id: "projects", value: 2 },
      { id: "technologies", value: 3 },
      { id: "articles", value: 1 },
    ]);
  });

  it("leaves out a zero", () => {
    expect(getSiteStats([project("Go")], []).map((stat) => stat.id)).toEqual([
      "projects",
      "technologies",
    ]);
  });

  it("shows nothing when there is too little to count", () => {
    expect(getSiteStats([], [post])).toEqual([]);
  });
});
