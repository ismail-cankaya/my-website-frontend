import type { BodyNode, PostBody } from "./types";

// An average adult reads about 200 words a minute on screen.
const WORDS_PER_MINUTE = 200;

// Collects the text of a node and everything inside it (recursion: a list holds
// items, an item holds paragraphs, a paragraph holds text).
function getNodeText(node: BodyNode): string {
  if (node.type === "text") return node.text;
  if (node.type === "figure") return node.attrs.caption;

  const children: readonly BodyNode[] = node.content ?? [];

  return children.map(getNodeText).join(" ");
}

export function countWords(body: PostBody): number {
  const text = body.content.map(getNodeText).join(" ");

  return text.split(/\s+/).filter(Boolean).length;
}

// "7 min read". Never less than one minute.
export function getReadingMinutes(body: PostBody): number {
  return Math.max(1, Math.ceil(countWords(body) / WORDS_PER_MINUTE));
}
