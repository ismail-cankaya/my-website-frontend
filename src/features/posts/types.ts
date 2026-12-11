import type { ProductMockVariant } from "@/components/ui/ProductMock";
import type { AppLocale } from "@/lib/i18n/routing";

// The contract between the site and the API (my-website-docs/architecture.md).
// Blog posts and news share one model; `type` tells them apart.
export type PostType = "blog" | "news";

// ---------------------------------------------------------------------------
// The post body, in the JSON shape the Tiptap editor (Phase 6) produces.
// Each node says what it is in `type`; TypeScript uses that field to know
// which other fields exist (a discriminated union).
// ---------------------------------------------------------------------------

export type TextMark =
  | { type: "bold" }
  | { type: "italic" }
  | { type: "code" }
  | { type: "link"; attrs: { href: string } };

export type TextNode = { type: "text"; text: string; marks?: TextMark[] };

export type ParagraphNode = { type: "paragraph"; content?: TextNode[] };

export type HeadingNode = { type: "heading"; attrs: { level: 2 | 3 }; content: TextNode[] };

export type BlockquoteNode = { type: "blockquote"; content: ParagraphNode[] };

export type CodeBlockNode = {
  type: "codeBlock";
  attrs?: { language?: string };
  content?: TextNode[];
};

export type ListItemNode = { type: "listItem"; content: ParagraphNode[] };

export type BulletListNode = { type: "bulletList"; content: ListItemNode[] };

export type OrderedListNode = { type: "orderedList"; content: ListItemNode[] };

// Our own Tiptap extensions (Phase 6): a note box, and a picture with a caption.
// Until images can be uploaded (Phase 6–7), the picture is a product drawing.
export type CalloutNode = { type: "callout"; content: ParagraphNode[] };

export type FigureNode = {
  type: "figure";
  attrs: { visual: ProductMockVariant; caption: string };
};

// Nodes that can stand directly in the body.
export type BlockNode =
  | ParagraphNode
  | HeadingNode
  | BlockquoteNode
  | CodeBlockNode
  | BulletListNode
  | OrderedListNode
  | CalloutNode
  | FigureNode;

// Every node anywhere in the tree.
export type BodyNode = BlockNode | ListItemNode | TextNode;

export type PostBody = { type: "doc"; content: BlockNode[] };

// ---------------------------------------------------------------------------
// The post itself
// ---------------------------------------------------------------------------

// Everything that is written differently in each language, including the address.
// What is written differently in each language, including the address.
export type PostTranslation = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  tags: string[];
};

// What every language of a post shares.
export type PostSharedFields = {
  id: string;
  type: PostType;
  // ISO date: "2026-12-04"
  publishedAt: string;
  cover: ProductMockVariant;
};

// A post in a list (cards, rows, "other posts"): one language, no body.
// `slugs` holds every language's address (language switch, hreflang).
export type PostSummary = PostSharedFields &
  PostTranslation & {
    slugs: Record<AppLocale, string>;
  };

// A post on its own page: the summary, its body and the reading time worked out from it.
export type LocalizedPost = PostSummary & {
  body: PostBody;
  readingMinutes: number;
};
