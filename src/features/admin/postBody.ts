import type { JSONContent } from "@tiptap/core";

import type {
  BlockNode,
  FigureNode,
  ListItemNode,
  ParagraphNode,
  PostBody,
  TextMark,
  TextNode,
} from "@/features/posts/types";

import { MOCK_VISUALS, type ContentImage, type MockVisual } from "./types";

// The editor's document (Tiptap's getJSON()) in exactly the shape the site
// draws and the API stores (features/posts/types.ts → PostBody, backend
// shared/richText.schema.ts). Tiptap adds attributes the site does not use
// (a link's target and rel, a list's start, a code block's `language: null`);
// they are left out here, the same way the API leaves them out. So the form's
// content equals the saved draft after a save, and "unsaved changes" stays off.
//
// Defaults follow the API: a heading, quote, list, list item or note without
// content gets `content: []`; a paragraph or code block without content has none.

/** What an empty editor holds: one empty paragraph. */
export function emptyPostBody(): PostBody {
  return { type: "doc", content: [{ type: "paragraph" }] };
}

function readString(attrs: JSONContent["attrs"], name: string): string {
  const value: unknown = attrs?.[name];
  return typeof value === "string" ? value : "";
}

function toMark(mark: { type: string; attrs?: Record<string, unknown> }): TextMark | null {
  switch (mark.type) {
    case "bold":
    case "italic":
    case "code":
      return { type: mark.type };
    case "link":
      return { type: "link", attrs: { href: readString(mark.attrs, "href") } };
    default:
      return null;
  }
}

function toTextNode(node: JSONContent): TextNode | null {
  if (node.type !== "text" || !node.text) return null;
  if (!node.marks) return { type: "text", text: node.text };

  const marks = node.marks.map(toMark).filter((mark) => mark !== null);
  return { type: "text", text: node.text, marks };
}

function toTextNodes(nodes: JSONContent[] = []): TextNode[] {
  return nodes.map(toTextNode).filter((node) => node !== null);
}

function toParagraph(node: JSONContent): ParagraphNode {
  return node.content
    ? { type: "paragraph", content: toTextNodes(node.content) }
    : { type: "paragraph" };
}

function toParagraphs(nodes: JSONContent[] = []): ParagraphNode[] {
  return nodes.filter((node) => node.type === "paragraph").map(toParagraph);
}

function toListItems(nodes: JSONContent[] = []): ListItemNode[] {
  return nodes
    .filter((node) => node.type === "listItem")
    .map((node) => ({ type: "listItem", content: toParagraphs(node.content) }));
}

function toVisual(attrs: JSONContent["attrs"]): MockVisual {
  const value = readString(attrs, "visual");
  return MOCK_VISUALS.find((visual) => visual === value) ?? "dashboard";
}

function isImage(value: unknown): value is ContentImage {
  if (typeof value !== "object" || value === null) return false;
  return "id" in value && "width" in value && "height" in value;
}

// Like the API: `image` and `alt` are written only when there is an uploaded picture.
function toFigure(attrs: JSONContent["attrs"]): FigureNode {
  const figure = { visual: toVisual(attrs), caption: readString(attrs, "caption") };
  const image: unknown = attrs?.image;
  if (!isImage(image)) return { type: "figure", attrs: figure };

  const { id, width, height } = image;
  const picture = { image: { id, width, height }, alt: readString(attrs, "alt") };
  return { type: "figure", attrs: { ...figure, ...picture } };
}

function toHeadingLevel(attrs: JSONContent["attrs"]): 2 | 3 {
  return attrs?.level === 3 ? 3 : 2;
}

function toCodeBlock(node: JSONContent): BlockNode {
  const language = readString(node.attrs, "language");
  return {
    type: "codeBlock",
    ...(language ? { attrs: { language } } : {}),
    ...(node.content ? { content: toTextNodes(node.content) } : {}),
  };
}

// One block of the body; null for anything the site cannot draw.
function toBlock(node: JSONContent): BlockNode | null {
  switch (node.type) {
    case "paragraph":
      return toParagraph(node);
    case "heading":
      return {
        type: "heading",
        attrs: { level: toHeadingLevel(node.attrs) },
        content: toTextNodes(node.content),
      };
    case "blockquote":
      return { type: "blockquote", content: toParagraphs(node.content) };
    case "callout":
      return { type: "callout", content: toParagraphs(node.content) };
    case "codeBlock":
      return toCodeBlock(node);
    case "bulletList":
      return { type: "bulletList", content: toListItems(node.content) };
    case "orderedList":
      return { type: "orderedList", content: toListItems(node.content) };
    case "figure":
      return toFigure(node.attrs);
    default:
      return null;
  }
}

/** The editor's JSON as a post body the site and the API accept. */
export function toPostBody(document: JSONContent): PostBody {
  const content = (document.content ?? []).map(toBlock).filter((block) => block !== null);
  return { type: "doc", content };
}
