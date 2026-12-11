import type { Editor } from "@tiptap/core";

import { isSafeHref } from "@/features/posts/components/RichText";

/** The address of the link at the cursor, or "" when the cursor is not on a link. */
export function getLinkHref(editor: Editor): string {
  const href: unknown = editor.getAttributes("link").href;
  return typeof href === "string" ? href : "";
}

/**
 * Puts a link on the selected text (or on the whole link the cursor is in).
 * With nothing selected, the address itself is written as the link's text.
 * False, and nothing changes, when the address is not allowed (isSafeHref).
 */
export function applyLink(editor: Editor, rawHref: string): boolean {
  const href = rawHref.trim();
  if (!isSafeHref(href)) return false;

  const { empty } = editor.state.selection;
  if (empty && !editor.isActive("link")) {
    return editor
      .chain()
      .focus()
      .insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] })
      .run();
  }

  return editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
}

/** Takes the link off the text at the cursor; the text stays. */
export function removeLink(editor: Editor): void {
  editor.chain().focus().extendMarkRange("link").unsetLink().run();
}
