import { Editor, type Content } from "@tiptap/core";

import { toPostBody } from "../postBody";
import { createPostExtensions } from "./extensions";

// A real editor with the post extensions, for tests (jsdom). Figures use a React
// node view, which needs <EditorContent>; headless, the document still works.
export function createTestEditor(content: Content = "") {
  return new Editor({
    element: document.createElement("div"),
    extensions: createPostExtensions(),
    content,
  });
}

/** The editor's document in the site's shape. */
export function bodyOf(editor: Editor) {
  return toPostBody(editor.getJSON());
}
