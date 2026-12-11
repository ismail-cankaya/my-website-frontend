import { afterEach, describe, expect, it } from "vitest";

import { bodyOf, createTestEditor } from "./testEditor";

// What the editor keeps from pasted or loaded HTML, and what its commands make.
// Every result must fit the site's PostBody (and the API's richTextSchema).

let editor: ReturnType<typeof createTestEditor>;

afterEach(() => editor.destroy());

function load(html: string) {
  editor = createTestEditor(html);
  return bodyOf(editor);
}

const text = (value: string) => ({ type: "text", text: value });
const paragraph = (value: string) => ({ type: "paragraph", content: [text(value)] });

describe("post editor extensions", () => {
  it("keeps the headings the site draws and turns others into paragraphs", () => {
    expect(load("<h1>A</h1><h2>B</h2><h3>C</h3><h4>D</h4>").content).toEqual([
      paragraph("A"),
      { type: "heading", attrs: { level: 2 }, content: [text("B")] },
      { type: "heading", attrs: { level: 3 }, content: [text("C")] },
      paragraph("D"),
    ]);
  });

  it("drops what the site cannot draw: line breaks, rules, strikes, images", () => {
    const body = load('<p>a<br>b <s>c</s></p><hr><img src="x.png"><p>d</p>');

    expect(body.content).toEqual([paragraph("a b c"), paragraph("d")]);
  });

  it("keeps safe links only, without the attributes the site does not use", () => {
    const body = load(
      '<p><a href="javascript:alert(1)">bad</a> <a href="https://example.com" target="_blank">ok</a></p>',
    );

    expect(body.content).toEqual([
      {
        type: "paragraph",
        content: [
          text("bad "),
          { ...text("ok"), marks: [{ type: "link", attrs: { href: "https://example.com" } }] },
        ],
      },
    ]);
  });

  it("holds paragraphs only in quotes and list items (no nesting)", () => {
    const body = load(
      "<blockquote><p>q</p></blockquote><ul><li><p>one</p><ul><li>nested</li></ul></li></ul>",
    );

    expect(body.content).toEqual([
      { type: "blockquote", content: [paragraph("q")] },
      { type: "bulletList", content: [{ type: "listItem", content: [paragraph("one")] }] },
      { type: "bulletList", content: [{ type: "listItem", content: [paragraph("nested")] }] },
    ]);
  });

  it("reads a note box and a figure back from their HTML", () => {
    const body = load(
      '<div data-type="callout"><p>Not</p></div><figure data-type="figure" data-visual="chart"><figcaption>Alt yazı</figcaption></figure>',
    );

    expect(body.content.slice(0, 2)).toEqual([
      { type: "callout", content: [paragraph("Not")] },
      { type: "figure", attrs: { visual: "chart", caption: "Alt yazı" } },
    ]);
  });

  it("wraps the paragraph in a note box and takes it out again", () => {
    editor = createTestEditor("<p>Not</p>");
    editor.commands.setTextSelection(2);

    editor.commands.toggleCallout();
    expect(bodyOf(editor).content[0]).toEqual({ type: "callout", content: [paragraph("Not")] });

    editor.commands.toggleCallout();
    expect(bodyOf(editor).content[0]).toEqual(paragraph("Not"));
  });

  it("adds a figure below the current block, even from inside a list", () => {
    editor = createTestEditor("<ul><li><p>one</p></li><li><p>two</p></li></ul><p>after</p>");
    editor.commands.setTextSelection(4);

    editor.commands.insertFigure();

    expect(bodyOf(editor).content.map((block) => block.type)).toEqual([
      "bulletList",
      "figure",
      "paragraph",
    ]);
  });

  it("does not change a loaded body when the cursor only moves", () => {
    editor = createTestEditor("<ul><li><p>last block is a list</p></li></ul>");
    const loaded = bodyOf(editor);

    editor.commands.setTextSelection(3);

    expect(bodyOf(editor)).toEqual(loaded);
  });
});
