import { describe, expect, it } from "vitest";

import { isSameContent } from "./draftForm";
import { emptyPostBody, toPostBody } from "./postBody";

const IMAGE = { id: "a1", width: 1600, height: 900 };

describe("toPostBody", () => {
  it("leaves out the attributes Tiptap adds and the site does not use", () => {
    const body = toPostBody({
      type: "doc",
      content: [
        { type: "codeBlock", attrs: { language: null }, content: [{ type: "text", text: "x" }] },
        { type: "orderedList", attrs: { start: 3, type: null }, content: [] },
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "site",
              marks: [{ type: "link", attrs: { href: "/tr", target: "_blank", rel: null } }],
            },
          ],
        },
      ],
    });

    expect(body.content).toEqual([
      { type: "codeBlock", content: [{ type: "text", text: "x" }] },
      { type: "orderedList", content: [] },
      {
        type: "paragraph",
        content: [
          { type: "text", text: "site", marks: [{ type: "link", attrs: { href: "/tr" } }] },
        ],
      },
    ]);
  });

  it("keeps a code block's language when one is chosen", () => {
    const body = toPostBody({
      type: "doc",
      content: [{ type: "codeBlock", attrs: { language: "ts" } }],
    });

    expect(body.content).toEqual([{ type: "codeBlock", attrs: { language: "ts" } }]);
  });

  it("fills missing content the way the API does", () => {
    const body = toPostBody({
      type: "doc",
      content: [
        { type: "paragraph" },
        { type: "heading", attrs: { level: 3 } },
        { type: "callout" },
      ],
    });

    expect(body.content).toEqual([
      { type: "paragraph" },
      { type: "heading", attrs: { level: 3 }, content: [] },
      { type: "callout", content: [] },
    ]);
  });

  it("drops nodes the site cannot draw and repairs a figure's drawing", () => {
    const body = toPostBody({
      type: "doc",
      content: [
        { type: "horizontalRule" },
        { type: "figure", attrs: { visual: "photo", caption: "Ekran", image: null, alt: "" } },
        { type: "figure", attrs: { visual: "list", caption: "", image: IMAGE, alt: "Panel" } },
      ],
    });

    expect(body.content).toEqual([
      { type: "figure", attrs: { visual: "dashboard", caption: "Ekran" } },
      { type: "figure", attrs: { visual: "list", caption: "", image: IMAGE, alt: "Panel" } },
    ]);
  });

  it("gives the same body back for an empty editor", () => {
    const body = toPostBody({ type: "doc", content: [{ type: "paragraph" }] });

    expect(isSameContent(body, emptyPostBody())).toBe(true);
  });
});
