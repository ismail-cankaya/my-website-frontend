import { describe, expect, it } from "vitest";

import { ApiError } from "./api-client";
import { isMissing, publicApiUrl } from "./public-api";

describe("publicApiUrl", () => {
  it("builds the address with the query, leaving empty values out", () => {
    expect(publicApiUrl("/posts", { locale: "tr", type: undefined, page: "2" })).toBe(
      "http://localhost:4000/api/v1/posts?locale=tr&page=2",
    );
  });
});

describe("isMissing", () => {
  it("is true for 404 and 400 answers only", () => {
    const answer = (status: number) => new ApiError({ status, code: "X", message: "x" });

    expect(isMissing(answer(404))).toBe(true);
    expect(isMissing(answer(400))).toBe(true);
    expect(isMissing(answer(500))).toBe(false);
    expect(isMissing(new Error("x"))).toBe(false);
  });
});
