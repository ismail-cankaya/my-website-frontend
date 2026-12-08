import { describe, expect, it } from "vitest";

import { countWords, getReadingMinutes } from "./readingTime";
import type { PostBody } from "./types";

function bodyWithWords(count: number): PostBody {
  const text = Array.from({ length: count }, () => "word").join(" ");

  return { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text }] }] };
}

describe("countWords", () => {
  it("counts words inside nested nodes and figure captions", () => {
    const body: PostBody = {
      type: "doc",
      content: [
        { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Two words" }] },
        {
          type: "bulletList",
          content: [
            {
              type: "listItem",
              content: [
                { type: "paragraph", content: [{ type: "text", text: "three more words" }] },
              ],
            },
          ],
        },
        { type: "figure", attrs: { visual: "grid", caption: "one" } },
        { type: "paragraph" },
      ],
    };

    expect(countWords(body)).toBe(6);
  });
});

describe("getReadingMinutes", () => {
  it("rounds up to whole minutes", () => {
    expect(getReadingMinutes(bodyWithWords(201))).toBe(2);
  });

  it("never says zero minutes", () => {
    expect(getReadingMinutes(bodyWithWords(0))).toBe(1);
  });
});
