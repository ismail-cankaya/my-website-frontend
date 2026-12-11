import { describe, expect, it } from "vitest";

import {
  getPageCount,
  getPostFormPath,
  getPostListPath,
  getPostsHref,
  parsePostsQuery,
} from "./postList";

describe("parsePostsQuery", () => {
  it("reads a known status and a page", () => {
    expect(parsePostsQuery({ status: "draft", page: "3" })).toEqual({ status: "draft", page: 3 });
  });

  it("falls back to every status and the first page", () => {
    expect(parsePostsQuery({})).toEqual({ status: undefined, page: 1 });
    expect(parsePostsQuery({ status: "deleted", page: "0" })).toEqual({
      status: undefined,
      page: 1,
    });
    expect(parsePostsQuery({ page: "abc" }).page).toBe(1);
    expect(parsePostsQuery({ page: "1.5" }).page).toBe(1);
  });

  it("takes the first value of a repeated parameter", () => {
    expect(parsePostsQuery({ status: ["published", "draft"], page: ["2", "5"] })).toEqual({
      status: "published",
      page: 2,
    });
  });
});

describe("getPostsHref", () => {
  it("leaves out the defaults", () => {
    expect(getPostsHref("blog", { page: 1 })).toBe("/admin/blog");
    expect(getPostsHref("news", { status: "draft", page: 1 })).toBe("/admin/news?status=draft");
    expect(getPostsHref("news", { status: "unpublished", page: 2 })).toBe(
      "/admin/news?status=unpublished&page=2",
    );
  });
});

describe("paths", () => {
  it("gives each type its own list and every post the same form address", () => {
    expect(getPostListPath("blog")).toBe("/admin/blog");
    expect(getPostListPath("news")).toBe("/admin/news");
    expect(getPostFormPath("b1")).toBe("/admin/posts/b1");
  });
});

describe("getPageCount", () => {
  it("rounds up and never goes below one", () => {
    expect(getPageCount({ page: 1, pageSize: 20, total: 41 })).toBe(3);
    expect(getPageCount({ page: 1, pageSize: 20, total: 40 })).toBe(2);
    expect(getPageCount({ page: 1, pageSize: 20, total: 0 })).toBe(1);
  });
});
