import type { Extensions } from "@tiptap/core";
import Blockquote from "@tiptap/extension-blockquote";
import { ListItem } from "@tiptap/extension-list";
import StarterKit from "@tiptap/starter-kit";

import { isSafeHref } from "@/features/posts/components/RichText";

import { Callout } from "./Callout";
import { Figure } from "./Figure";

/**
 * The post editor's building blocks (Phase 6b, Decision 2): only what the site
 * can draw (features/posts/types.ts → PostBody) and the API accepts
 * (backend shared/richText.schema.ts). Anything else, typed or pasted, has no
 * place in the document and is dropped by the editor.
 */
export function createPostExtensions(): Extensions {
  return [
    StarterKit.configure({
      // Level 1 is the page title.
      heading: { levels: [2, 3] },
      // Replaced below by versions that hold paragraphs only.
      blockquote: false,
      listItem: false,
      // The site draws none of these.
      hardBreak: false,
      horizontalRule: false,
      strike: false,
      underline: false,
      // It adds an empty paragraph after a list or picture at the end on the first
      // click: the form would show "unsaved changes" without a change. The gap
      // cursor (arrow keys) reaches the place after a last picture instead.
      trailingNode: false,
      link: {
        // A click in the editor places the cursor; it does not open the address.
        openOnClick: false,
        autolink: false,
        // Same rule as the site: a link must never run code (javascript:…).
        isAllowedUri: (url) => isSafeHref(url),
        HTMLAttributes: { target: null, rel: null },
      },
    }),
    // No nested lists, no lists or headings inside a quote: the site's shape
    // (ListItemNode, BlockquoteNode) holds paragraphs only.
    Blockquote.extend({ content: "paragraph+" }),
    ListItem.extend({ content: "paragraph+" }),
    Callout,
    Figure,
  ];
}
