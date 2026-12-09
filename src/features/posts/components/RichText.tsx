import { Fragment, type ReactNode } from "react";

import type { TextMark, TextNode } from "../types";

// Addresses a link in a post may point to. Anything else (for example "javascript:")
// is shown as plain text: post bodies are written in the admin panel, and a link
// must never be able to run code in a visitor's browser.
const SAFE_LINK_PREFIXES = ["https://", "http://", "mailto:", "/"];

// "//evil.example" and "/\evil.example" look like same-site paths but browsers
// open them as another site's address (a backslash is read as a slash).
const OTHER_SITE_PREFIXES = ["//", "/\\"];

export function isSafeHref(href: string): boolean {
  const hasSafePrefix = SAFE_LINK_PREFIXES.some((prefix) => href.startsWith(prefix));
  const pointsToOtherSite = OTHER_SITE_PREFIXES.some((prefix) => href.startsWith(prefix));

  return hasSafePrefix && !pointsToOtherSite;
}

// Wraps text in the element of one mark: bold -> <strong>, link -> <a>...
function applyMark(children: ReactNode, mark: TextMark): ReactNode {
  switch (mark.type) {
    case "bold":
      return <strong>{children}</strong>;
    case "italic":
      return <em>{children}</em>;
    case "code":
      return <code>{children}</code>;
    case "link":
      return isSafeHref(mark.attrs.href) ? <a href={mark.attrs.href}>{children}</a> : children;
  }
}

type RichTextProps = {
  nodes?: TextNode[];
};

// Inline text of a paragraph or heading. A piece of text can carry several marks
// ("bold" and "link"); each one wraps the result of the previous one.
export function RichText({ nodes = [] }: RichTextProps) {
  return nodes.map((node, index) => (
    <Fragment key={index}>{(node.marks ?? []).reduce<ReactNode>(applyMark, node.text)}</Fragment>
  ));
}
