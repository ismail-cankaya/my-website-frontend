import { mergeAttributes, Node } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      /** Puts the selected paragraphs in a note box, or takes them out of it. */
      toggleCallout: () => ReturnType;
    };
  }
}

// The note box of a post (features/posts/types.ts → CalloutNode): one or more
// paragraphs the site draws in a framed panel (ArticleBody → .callout).
export const Callout = Node.create({
  name: "callout",
  group: "block",
  content: "paragraph+",
  // Pasting into a note box keeps the box (the box "defines" its content).
  defining: true,

  parseHTML() {
    return [{ tag: 'div[data-type="callout"]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes, { "data-type": "callout", role: "note" }), 0];
  },

  addCommands() {
    return {
      toggleCallout:
        () =>
        ({ commands }) =>
          commands.toggleWrap(this.name),
    };
  },
});
