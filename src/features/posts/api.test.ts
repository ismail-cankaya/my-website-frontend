import { afterEach, describe, expect, it, vi } from "vitest";

import { paragraph, doc } from "./bodyBuilders";
import type { PostSummary } from "./types";

import { getAllPostSlugs, getLatestPosts, getPost, getPosts, getRelatedPosts } from "./api";

// Outside Next.js there is no cache: the cache calls only need to exist.
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

function summary(id: string, slugs: { tr: string; en: string }) {
  return { id, type: "blog", slug: slugs.tr, slugs, title: id } as unknown as PostSummary;
}

const POSTS = [
  summary("a", { tr: "yeni-surum", en: "new-release" }),
  summary("b", { tr: "monolit", en: "monolith" }),
  summary("c", { tr: "tasarim", en: "design" }),
  summary("d", { tr: "ekip", en: "team" }),
];

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status });
}

// A fake API that sends the list two posts at a time, whatever page size is asked.
function pageOfPosts(url: URL): Response {
  const page = Number(url.searchParams.get("page"));
  const data = POSTS.slice((page - 1) * 2, page * 2);
  return jsonResponse(200, { data, meta: { page, pageSize: 2, total: POSTS.length } });
}

function stubApi(single: Response = jsonResponse(200, { data: {} })) {
  const fetchMock = vi.fn(async (address: string) => {
    const url = new URL(address);
    return url.pathname === "/api/v1/posts" ? pageOfPosts(url) : single;
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getPosts", () => {
  it("reads every page of the list", async () => {
    const fetchMock = stubApi();

    expect(await getPosts("tr")).toEqual(POSTS);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1/posts?locale=tr&page=2&pageSize=50",
      expect.anything(),
    );
  });

  it("asks for one type only when given", async () => {
    const fetchMock = stubApi();

    await getPosts("en", "news");

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1/posts?locale=en&type=news&page=1&pageSize=50",
      expect.anything(),
    );
  });

  it("stops at an empty page even if the total says more", async () => {
    const fetchMock = vi.fn(async () =>
      jsonResponse(200, { data: [], meta: { page: 1, pageSize: 50, total: 3 } }),
    );
    vi.stubGlobal("fetch", fetchMock);

    expect(await getPosts("tr")).toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe("getLatestPosts and getRelatedPosts", () => {
  it("returns the newest three posts", async () => {
    stubApi();

    expect((await getLatestPosts("tr")).map((post) => post.id)).toEqual(["a", "b", "c"]);
  });

  it("leaves the current post out of the related posts", async () => {
    stubApi();

    expect((await getRelatedPosts("tr", "a")).map((post) => post.id)).toEqual(["b", "c"]);
  });
});

describe("getPost", () => {
  it("returns the post with its reading time", async () => {
    const body = doc(paragraph("Kısa bir yazı."));
    const fetchMock = stubApi(jsonResponse(200, { data: { ...POSTS[0], body } }));

    const post = await getPost("tr", "yeni-surum");

    expect(post?.body).toEqual(body);
    expect(post?.readingMinutes).toBe(1);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1/posts/yeni-surum?locale=tr",
      expect.anything(),
    );
  });

  it("returns null when the API knows no such post", async () => {
    stubApi(jsonResponse(404, { error: { code: "NOT_FOUND", message: "Post not found" } }));

    expect(await getPost("tr", "olmayan")).toBeNull();
  });
});

describe("getAllPostSlugs", () => {
  it("lists every slug of every language", async () => {
    stubApi();

    const slugs = await getAllPostSlugs();

    expect(slugs).toHaveLength(8);
    expect(slugs).toEqual(expect.arrayContaining(["yeni-surum", "new-release"]));
  });
});
