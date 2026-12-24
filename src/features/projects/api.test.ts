import { afterEach, describe, expect, it, vi } from "vitest";

import type { LocalizedProject } from "./types";

import {
  getAllProjectSlugs,
  getFeaturedProjects,
  getNextProject,
  getProject,
  getProjects,
} from "./api";

// Outside Next.js there is no cache: the cache calls only need to exist.
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

function project(id: string, slugs: { tr: string; en: string }, isFeatured = true) {
  return { id, slug: slugs.tr, slugs, isFeatured, title: id } as unknown as LocalizedProject;
}

const PROJECTS = [
  project("a", { tr: "gorev-takibi", en: "task-tracker" }),
  project("b", { tr: "saha-ekibi", en: "field-team" }, false),
  project("c", { tr: "odeme", en: "payments" }),
  project("d", { tr: "rapor", en: "reports" }),
  project("e", { tr: "stok", en: "stock" }),
];

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status });
}

// A fake API: the list for /projects, one answer for any /projects/:slug.
function stubApi(single: Response = jsonResponse(200, { data: PROJECTS[0] })) {
  const fetchMock = vi.fn(async (url: string) => {
    const { pathname } = new URL(url);
    return pathname === "/api/v1/projects" ? jsonResponse(200, { data: PROJECTS }) : single;
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("projects api", () => {
  it("asks the API for the published projects in one language", async () => {
    const fetchMock = stubApi();

    expect(await getProjects("en")).toEqual(PROJECTS);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1/projects?locale=en",
      expect.anything(),
    );
  });

  it("returns at most three featured projects", async () => {
    stubApi();

    const featured = await getFeaturedProjects("tr");

    expect(featured.map((item) => item.id)).toEqual(["a", "c", "d"]);
  });

  it("asks for a project by its slug, in the page's language", async () => {
    const fetchMock = stubApi();

    expect(await getProject("en", "görev takibi")).toEqual(PROJECTS[0]);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1/projects/g%C3%B6rev%20takibi?locale=en",
      expect.anything(),
    );
  });

  it("returns null when the API knows no such project", async () => {
    stubApi(jsonResponse(404, { error: { code: "NOT_FOUND", message: "Project not found" } }));

    expect(await getProject("tr", "olmayan-proje")).toBeNull();
  });

  it("passes other errors on", async () => {
    stubApi(jsonResponse(500, { error: { code: "INTERNAL", message: "Boom" } }));

    await expect(getProject("tr", "gorev-takibi")).rejects.toMatchObject({ status: 500 });
  });

  it("starts again from the first project after the last one", async () => {
    stubApi();

    const next = await getNextProject("tr", "e");

    expect(next?.id).toBe("a");
  });

  it("lists every slug of every language", async () => {
    stubApi();

    const slugs = await getAllProjectSlugs();

    expect(slugs).toHaveLength(10);
    expect(slugs).toContain("gorev-takibi");
    expect(slugs).toContain("task-tracker");
  });
});
