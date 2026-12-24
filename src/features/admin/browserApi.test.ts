import { afterEach, describe, expect, it, vi } from "vitest";

import { reorderProjects, saveProject, signIn } from "./browserApi";
import type { ProjectDraftContent, ProjectDraftTranslation } from "./types";

const blankTranslation: ProjectDraftTranslation = {
  slug: "",
  title: "",
  category: "",
  headline: "",
  summary: "",
  platform: "",
  role: "",
  problem: "",
  solution: "",
  result: "",
  imageAlt: "",
};

const content: ProjectDraftContent = {
  year: 2026,
  technologies: ["Next.js"],
  isFeatured: false,
  visual: "dashboard",
  image: null,
  links: { repository: "", live: "", download: "" },
  translations: { tr: blankTranslation, en: blankTranslation },
  metrics: [],
};

function stubFetch(status: number, body?: unknown) {
  const fetchMock = vi.fn(
    async () =>
      new Response(body === undefined ? null : JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" },
      }),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function sentRequest(fetchMock: ReturnType<typeof stubFetch>) {
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
  return { url, method: init.method, body: JSON.parse(String(init.body)) as unknown };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("browserApi", () => {
  it("saves the whole draft with its version", async () => {
    const fetchMock = stubFetch(200, { data: { id: "p1", version: 4 } });
    await saveProject({ id: "p1", version: 3, content });

    expect(sentRequest(fetchMock)).toEqual({
      url: "/api/v1/admin/projects/p1",
      method: "PUT",
      body: { version: 3, content },
    });
  });

  it("sends the new project order", async () => {
    const fetchMock = stubFetch(204);

    await reorderProjects(["b", "a"]);

    expect(sentRequest(fetchMock)).toEqual({
      url: "/api/v1/admin/projects/order",
      method: "PUT",
      body: { ids: ["b", "a"] },
    });
  });

  it("signs in and returns the admin", async () => {
    const user = { id: "u1", email: "a@b.c", name: "Admin" };
    const fetchMock = stubFetch(200, { data: { user } });

    await expect(signIn("a@b.c", "pw")).resolves.toEqual(user);
    expect(sentRequest(fetchMock)).toEqual({
      url: "/api/v1/auth/login",
      method: "POST",
      body: { email: "a@b.c", password: "pw" },
    });
  });
});
