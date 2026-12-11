import { describe, expect, it } from "vitest";

import { getPageCount, getPostsHref, parsePostsQuery } from "./postList";

describe("parsePostsQuery", () => {
  it("reads a known type and a page", () => {
    expect(parsePostsQuery({ type: "news", page: "3" })).toEqual({ type: "news", page: 3 });
  });

  it("falls back to every type and the first page", () => {
    expect(parsePostsQuery({})).toEqual({ type: undefined, page: 1 });
    expect(parsePostsQuery({ type: "video", page: "0" })).toEqual({ type: undefined, page: 1 });
    expect(parsePostsQuery({ page: "abc" }).page).toBe(1);
    expect(parsePostsQuery({ page: "1.5" }).page).toBe(1);
  });

  it("takes the first value of a repeated parameter", () => {
    expect(parsePostsQuery({ type: ["blog", "news"], page: ["2", "5"] })).toEqual({
      type: "blog",
      page: 2,
    });
  });
});

describe("getPostsHref", () => {
  it("leaves out the defaults", () => {
    expect(getPostsHref({ page: 1 })).toBe("/admin/posts");
    expect(getPostsHref({ type: "blog", page: 1 })).toBe("/admin/posts?type=blog");
    expect(getPostsHref({ type: "news", page: 2 })).toBe("/admin/posts?type=news&page=2");
  });
});

describe("getPageCount", () => {
  it("rounds up and never goes below one", () => {
    expect(getPageCount({ page: 1, pageSize: 20, total: 41 })).toBe(3);
    expect(getPageCount({ page: 1, pageSize: 20, total: 40 })).toBe(2);
    expect(getPageCount({ page: 1, pageSize: 20, total: 0 })).toBe(1);
  });
});
