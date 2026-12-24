import { describe, expect, it } from "vitest";

import { filterPosts, getAllTags, isFiltering } from "./filterPosts";
import type { PostSummary } from "./types";

function post(id: string, title: string, tags: string[]): PostSummary {
  return {
    id,
    title,
    tags,
    type: "blog",
    publishedAt: "2026-12-01",
    cover: "code",
    image: null,
    slug: id,
    slugs: { tr: id, en: id },
    excerpt: "Kısa özet",
    author: "İsmail Çankaya",
    imageAlt: "",
  };
}

const POSTS = [
  post("a", "IŞIK hızında testler", ["Test"]),
  post("b", "İyi isimler", ["Mimari", "test"]),
];

function find(query: string, tag = ""): string[] {
  return filterPosts(POSTS, { query, tag }, "tr").map((item) => item.id);
}

describe("filterPosts", () => {
  it("compares letters by Turkish rules", () => {
    expect(find("ışık")).toEqual(["a"]);
    expect(find("İYİ")).toEqual(["b"]);
  });

  it("wants every word, in any order", () => {
    expect(find("testler ışık")).toEqual(["a"]);
    expect(find("ışık isimler")).toEqual([]);
  });

  it("filters by tag in any letter case, together with the search", () => {
    expect(find("", "TEST")).toEqual(["a", "b"]);
    expect(find("isimler", "Test")).toEqual(["b"]);
  });

  it("lists every tag once", () => {
    expect(getAllTags(POSTS, "tr")).toEqual(["Mimari", "Test"]);
  });

  it("does not count spaces as a search", () => {
    expect(isFiltering({ query: "  ", tag: "" })).toBe(false);
  });
});
