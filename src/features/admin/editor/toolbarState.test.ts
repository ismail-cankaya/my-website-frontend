import { afterEach, describe, expect, it } from "vitest";

import { bodyOf, createTestEditor } from "./testEditor";
import { applyBlockStyle, readToolbarState } from "./toolbarState";

let editor: ReturnType<typeof createTestEditor>;

afterEach(() => editor.destroy());

describe("toolbar state", () => {
  it("shows what is on where the cursor is", () => {
    editor = createTestEditor("<ul><li><p><strong>kalın</strong></p></li></ul>");
    editor.commands.setTextSelection(4);

    const state = readToolbarState(editor);

    expect(state).toMatchObject({ blockStyle: "paragraph", bold: true, bulletList: true });
    expect(state).toMatchObject({ italic: false, orderedList: false, canUndo: false });
  });

  it("changes the paragraph style and can undo it", () => {
    editor = createTestEditor("<p>Başlık</p>");
    editor.commands.setTextSelection(2);

    applyBlockStyle(editor, "heading3");
    expect(readToolbarState(editor).blockStyle).toBe("heading3");
    expect(bodyOf(editor).content[0]).toMatchObject({ type: "heading", attrs: { level: 3 } });

    applyBlockStyle(editor, "codeBlock");
    expect(readToolbarState(editor).blockStyle).toBe("codeBlock");

    applyBlockStyle(editor, "paragraph");
    expect(readToolbarState(editor)).toMatchObject({ blockStyle: "paragraph", canUndo: true });
  });
});
