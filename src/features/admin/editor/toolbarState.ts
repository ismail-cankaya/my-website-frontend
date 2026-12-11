import type { Editor } from "@tiptap/core";

// The paragraph styles the toolbar's first menu offers.
export type BlockStyle = "paragraph" | "heading2" | "heading3" | "codeBlock";

export const BLOCK_STYLES: readonly BlockStyle[] = [
  "paragraph",
  "heading2",
  "heading3",
  "codeBlock",
];

// What the toolbar shows as "on" where the cursor is, and what can be undone.
export type ToolbarState = {
  blockStyle: BlockStyle;
  bold: boolean;
  italic: boolean;
  code: boolean;
  link: boolean;
  bulletList: boolean;
  orderedList: boolean;
  blockquote: boolean;
  callout: boolean;
  canUndo: boolean;
  canRedo: boolean;
};

function getBlockStyle(editor: Editor): BlockStyle {
  if (editor.isActive("heading", { level: 2 })) return "heading2";
  if (editor.isActive("heading", { level: 3 })) return "heading3";
  if (editor.isActive("codeBlock")) return "codeBlock";
  return "paragraph";
}

/** Reads the toolbar's state from the editor (useEditorState calls it after every change). */
export function readToolbarState(editor: Editor): ToolbarState {
  return {
    blockStyle: getBlockStyle(editor),
    bold: editor.isActive("bold"),
    italic: editor.isActive("italic"),
    code: editor.isActive("code"),
    link: editor.isActive("link"),
    bulletList: editor.isActive("bulletList"),
    orderedList: editor.isActive("orderedList"),
    blockquote: editor.isActive("blockquote"),
    callout: editor.isActive("callout"),
    canUndo: editor.can().undo(),
    canRedo: editor.can().redo(),
  };
}

/** Turns the block(s) at the cursor into the chosen style. */
export function applyBlockStyle(editor: Editor, style: BlockStyle): void {
  const chain = editor.chain().focus();

  if (style === "heading2") chain.setHeading({ level: 2 }).run();
  else if (style === "heading3") chain.setHeading({ level: 3 }).run();
  else if (style === "codeBlock") chain.setCodeBlock().run();
  else chain.setParagraph().run();
}
