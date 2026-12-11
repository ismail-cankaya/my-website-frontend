import { afterEach, describe, expect, it } from "vitest";

import { applyLink, getLinkHref, removeLink } from "./linkCommands";
import { bodyOf, createTestEditor } from "./testEditor";

let editor: ReturnType<typeof createTestEditor>;

afterEach(() => editor.destroy());

describe("link commands", () => {
  it("links the selected text", () => {
    editor = createTestEditor("<p>Bizi okuyun</p>");
    editor.commands.setTextSelection({ from: 1, to: 5 });

    expect(applyLink(editor, "  https://example.com ")).toBe(true);
    expect(getLinkHref(editor)).toBe("https://example.com");
    expect(bodyOf(editor).content[0]).toEqual({
      type: "paragraph",
      content: [
        {
          type: "text",
          text: "Bizi",
          marks: [{ type: "link", attrs: { href: "https://example.com" } }],
        },
        { type: "text", text: " okuyun" },
      ],
    });
  });

  it("writes the address itself when nothing is selected", () => {
    editor = createTestEditor("<p>Adres</p>");
    editor.commands.setTextSelection(6);

    applyLink(editor, "/tr/iletisim");

    expect(bodyOf(editor).content[0]).toEqual({
      type: "paragraph",
      content: [
        { type: "text", text: "Adres" },
        {
          type: "text",
          text: "/tr/iletisim",
          marks: [{ type: "link", attrs: { href: "/tr/iletisim" } }],
        },
      ],
    });
  });

  it("refuses addresses that could run code or leave the site unnoticed", () => {
    editor = createTestEditor("<p>Tıkla</p>");
    editor.commands.setTextSelection({ from: 1, to: 6 });

    expect(applyLink(editor, "javascript:alert(1)")).toBe(false);
    expect(applyLink(editor, "//evil.example")).toBe(false);
    expect(applyLink(editor, "www.example.com")).toBe(false);
    expect(getLinkHref(editor)).toBe("");
  });

  it("takes a link off and keeps its text", () => {
    editor = createTestEditor('<p><a href="https://example.com">Bağlantı</a></p>');
    editor.commands.setTextSelection(3);

    removeLink(editor);

    expect(bodyOf(editor).content[0]).toEqual({
      type: "paragraph",
      content: [{ type: "text", text: "Bağlantı" }],
    });
  });
});
