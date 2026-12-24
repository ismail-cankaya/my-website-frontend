import { describe, expect, it } from "vitest";

import { buildRss } from "./rss";

describe("buildRss", () => {
  it("writes readable XML even when the texts contain markup", () => {
    const xml = buildRss({
      title: "Blog",
      description: "Notlar",
      locale: "tr",
      link: "https://example.com/tr/blog",
      feedLink: "https://example.com/tr/rss.xml",
      items: [
        {
          title: "A & B <script>",
          link: "https://example.com/tr/blog/a",
          description: "Özet",
          publishedAt: "2026-12-04",
          tags: ["C++"],
        },
      ],
    });

    const document = new DOMParser().parseFromString(xml, "text/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(document.querySelector("item > title")?.textContent).toBe("A & B <script>");
    expect(document.querySelector("item > pubDate")?.textContent).toBe(
      "Fri, 04 Dec 2026 00:00:00 GMT",
    );
    expect(document.querySelector("item > category")?.textContent).toBe("C++");
  });
});
