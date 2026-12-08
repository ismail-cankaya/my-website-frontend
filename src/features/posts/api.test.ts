import { describe, expect, it } from "vitest";

import {
  findPostAddress,
  getAllPostSlugs,
  getLatestPosts,
  getPost,
  getPosts,
  getRelatedPosts,
} from "./api";

describe("getPosts", () => {
  it("lists the newest post first", async () => {
    const posts = await getPosts("tr");
    const dates = posts.map((post) => post.publishedAt);

    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("filters by type", async () => {
    const news = await getPosts("en", "news");

    expect(news.length).toBeGreaterThan(0);
    expect(news.every((post) => post.type === "news")).toBe(true);
  });

  it("returns posts in the requested language with a reading time", async () => {
    const [post] = await getPosts("en");

    expect(post.slug).toBe(post.slugs.en);
    expect(post.readingMinutes).toBeGreaterThanOrEqual(1);
  });
});

describe("getLatestPosts", () => {
  it("returns three posts by default", async () => {
    expect(await getLatestPosts("tr")).toHaveLength(3);
  });
});

describe("getPost", () => {
  it("finds a post by its slug in the same language", async () => {
    const post = await getPost("tr", "blog", "monolitten-servislere-gecis");

    expect(post?.title).toBe("Monolitten servislere geçişte öğrendiklerimiz");
  });

  it("does not find a post under the wrong type", async () => {
    expect(await getPost("tr", "news", "monolitten-servislere-gecis")).toBeNull();
  });

  it("does not find a post by the other language's slug", async () => {
    expect(await getPost("en", "blog", "monolitten-servislere-gecis")).toBeNull();
  });
});

describe("findPostAddress", () => {
  it("translates a slug into the other language", async () => {
    expect(await findPostAddress("en", "monolitten-servislere-gecis")).toEqual({
      type: "blog",
      slug: "from-monolith-to-modules",
    });
  });

  it("tells the real type of a post", async () => {
    expect(await findPostAddress("tr", "saha-ekibi-yeni-surum")).toEqual({
      type: "news",
      slug: "saha-ekibi-yeni-surum",
    });
  });

  it("returns null for an unknown slug", async () => {
    expect(await findPostAddress("tr", "no-such-post")).toBeNull();
  });
});

describe("getRelatedPosts", () => {
  it("never includes the current post", async () => {
    const related = await getRelatedPosts("tr", "monolith-to-modules");

    expect(related).toHaveLength(2);
    expect(related.map((post) => post.id)).not.toContain("monolith-to-modules");
  });
});

describe("getAllPostSlugs", () => {
  it("lists every language's slug once", async () => {
    const slugs = await getAllPostSlugs();

    expect(slugs).toContain("monolitten-servislere-gecis");
    expect(slugs).toContain("from-monolith-to-modules");
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
