import { describe, expect, it } from "vitest";

import {
  findLocalizedSlug,
  getFeaturedProjects,
  getNextProject,
  getProject,
  getProjectSlugs,
  getProjects,
} from "./api";

describe("projects api", () => {
  it("lists projects in their display order", async () => {
    const projects = await getProjects("tr");

    expect(projects.map((project) => project.order)).toEqual([1, 2, 3, 4]);
  });

  it("returns at most three featured projects", async () => {
    const featured = await getFeaturedProjects("en");

    expect(featured).toHaveLength(3);
    expect(featured.every((project) => project.isFeatured)).toBe(true);
  });

  it("returns a project in the requested language, with both slugs", async () => {
    const project = await getProject("en", "task-tracker");

    expect(project?.title).toBe("Task Tracker");
    expect(project?.slugs).toEqual({ tr: "gorev-takibi", en: "task-tracker" });
  });

  it("returns null for an unknown slug", async () => {
    expect(await getProject("tr", "olmayan-proje")).toBeNull();
  });

  it("does not accept a slug from the other language", async () => {
    expect(await getProject("en", "gorev-takibi")).toBeNull();
  });

  it("translates a slug from the other language", async () => {
    expect(await findLocalizedSlug("en", "gorev-takibi")).toBe("task-tracker");
    expect(await findLocalizedSlug("tr", "task-tracker")).toBe("gorev-takibi");
    expect(await findLocalizedSlug("tr", "olmayan-proje")).toBeNull();
  });

  it("starts again from the first project after the last one", async () => {
    const projects = await getProjects("tr");
    const lastProject = projects[projects.length - 1];

    const next = await getNextProject("tr", lastProject.id);

    expect(next.id).toBe(projects[0].id);
  });

  it("lists every slug of a language", async () => {
    expect(await getProjectSlugs("en")).toEqual([
      "task-tracker",
      "field-crew",
      "deploy-tool",
      "report-hub",
    ]);
  });
});
