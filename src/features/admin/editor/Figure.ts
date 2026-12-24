import { mergeAttributes, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";

import { FigureView } from "./FigureView";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    figure: {
      /** Adds a picture (a drawing until one is uploaded) with an empty caption below the current block. */
      insertFigure: () => ReturnType;
    };
  }
}

// A picture with a caption inside a post (features/posts/types.ts → FigureNode).
// The picture is a product drawing, or an uploaded image. An atom: the editor
// treats it as one piece; its picture and caption are changed in FigureView,
// not typed into the document.
function readImage(element: HTMLElement): unknown {
  try {
    return JSON.parse(element.getAttribute("data-image") ?? "null");
  } catch {
    return null;
  }
}

export const Figure = Node.create({
  name: "figure",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      visual: {
        default: "dashboard",
        parseHTML: (element) => element.getAttribute("data-visual"),
        renderHTML: (attributes) => ({ "data-visual": attributes.visual }),
      },
      caption: {
        default: "",
        parseHTML: (element) => element.querySelector("figcaption")?.textContent ?? "",
        // Written as the <figcaption> below, not as an attribute.
        renderHTML: () => ({}),
      },
      // The uploaded picture { id, width, height }, kept when a figure is copied.
      image: {
        default: null,
        parseHTML: readImage,
        renderHTML: (attributes) =>
          attributes.image ? { "data-image": JSON.stringify(attributes.image) } : {},
      },
      alt: {
        default: "",
        parseHTML: (element) => element.getAttribute("data-alt") ?? "",
        renderHTML: (attributes) => (attributes.alt ? { "data-alt": attributes.alt } : {}),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'figure[data-type="figure"]' }];
  },

  renderHTML({ node, HTMLAttributes }) {
    const caption = typeof node.attrs.caption === "string" ? node.attrs.caption : "";
    return [
      "figure",
      mergeAttributes(HTMLAttributes, { "data-type": "figure" }),
      ["figcaption", {}, caption],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(FigureView);
  },

  addCommands() {
    return {
      // Below the top-level block the cursor is in, never inside it: a picture
      // cannot stand in a list or a note box, which would otherwise be split.
      insertFigure:
        () =>
        ({ state, commands }) => {
          const { $from } = state.selection;
          const position = $from.depth > 0 ? $from.after(1) : $from.pos;
          const figure = { type: this.name, attrs: { visual: "dashboard", caption: "" } };
          return commands.insertContentAt(position, figure);
        },
    };
  },
});
