import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { cache, Suspense } from "react";

import { ApiError } from "@/lib/api-client";
import { getLoginPath } from "@/features/admin/adminGate";
import { PostEditor } from "@/features/admin/components/PostEditor";
import { getDisplayTitle } from "@/features/admin/display";
import { getPostFormPath } from "@/features/admin/postList";
import { getAdminPost } from "@/features/admin/serverApi";
import type { AdminPost } from "@/features/admin/types";

type EditPostPageProps = PageProps<"/admin/posts/[id]">;

// cache: the title (generateMetadata) and the form read the draft once per request.
const readPost = cache(getAdminPost);

// Reads the draft; an ended session sends the admin to sign in and back here.
async function loadPost(id: string): Promise<AdminPost> {
  try {
    const post = await readPost(id);
    if (!post) notFound();
    return post;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(getLoginPath(getPostFormPath(id)));
    }
    throw error;
  }
}

export async function generateMetadata({ params }: EditPostPageProps): Promise<Metadata> {
  const { id } = await params;
  const t = await getTranslations("admin.posts");
  const post = await readPost(id).catch(() => null);
  if (!post) return { title: t("untitled") };

  const { tr, en } = post.content.translations;
  return { title: getDisplayTitle({ tr: tr.title, en: en.title }, t("untitled")) };
}

async function EditPostContent({ params }: EditPostPageProps) {
  const { id } = await params;
  const post = await loadPost(id);

  // key: when the server sends a newer version, the form starts over from it.
  return <PostEditor key={post.version} post={post} now={new Date().toISOString()} />;
}

// /admin/posts/<id>: one blog post's or news item's form.
export default function EditPostPage(props: EditPostPageProps) {
  return (
    <Suspense>
      <EditPostContent {...props} />
    </Suspense>
  );
}
