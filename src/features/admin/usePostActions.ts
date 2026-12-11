"use client";

import {
  deletePost,
  discardPostChanges,
  publishPost,
  refreshSiteContent,
  savePost,
  unpublishPost,
} from "./browserApi";
import { getPostListPath } from "./postList";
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
  refreshSite: () => refreshSiteContent("posts"),
};

/**
 * The post form's state and actions: useDraftActions with the post requests.
 * After "Sil" the admin goes back to the list of the post's type (blog or news).
 */
export function usePostActions(post: AdminPost) {
  const paths: DraftPaths = {
    list: getPostListPath(post.content.type),
    preview: getPostPreviewPath,
  };
  return useDraftActions(post, POST_API, paths);
}
