"use client";

import { deletePost, discardPostChanges, publishPost, savePost, unpublishPost } from "./browserApi";
import { POSTS_PATH } from "./postList";
import type { AdminPost, PostDraftContent } from "./types";
import { useDraftActions, type DraftApi, type DraftPaths } from "./useDraftActions";

/** The post preview opens in Turkish; the site's language switch leads to English. */
export function getPostPreviewPath(id: string): string {
  return `/tr/preview/posts/${id}`;
}

const POST_API: DraftApi<PostDraftContent, AdminPost> = {
  save: savePost,
  publish: publishPost,
  unpublish: unpublishPost,
  discard: discardPostChanges,
  remove: deletePost,
};

const POST_PATHS: DraftPaths = { list: POSTS_PATH, preview: getPostPreviewPath };

/** The post form's state and actions: useDraftActions with the post requests. */
export function usePostActions(post: AdminPost) {
  return useDraftActions(post, POST_API, POST_PATHS);
}
