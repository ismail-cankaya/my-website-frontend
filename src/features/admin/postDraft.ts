import { siteConfig } from "@/config/site";

import { emptyPostBody } from "./postBody";
import type { PostDraftContent, PostDraftTranslation, PostType } from "./types";

function emptyTranslation(): PostDraftTranslation {
  return {
    slug: "",
    title: "",
    excerpt: "",
    author: siteConfig.name,
    tags: [],
    imageAlt: "",
    body: emptyPostBody(),
  };
}

/**
 * A brand-new blog post or news item: every key is there, only the author is filled in.
 * The type comes from the button ("Yeni blog yazısı" / "Yeni haber").
 */
export function emptyPostContent(type: PostType): PostDraftContent {
  return {
    type,
    cover: null,
    image: null,
    translations: { tr: emptyTranslation(), en: emptyTranslation() },
  };
}
