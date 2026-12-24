import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { cache, Suspense } from "react";

import { getLoginPath } from "@/features/admin/adminGate";
import { PreviewBanner } from "@/features/admin/components/PreviewBanner";
import { toPreviewPost } from "@/features/admin/draftToSite";
import { getPostFormPath } from "@/features/admin/postList";
import { getAdminPost } from "@/features/admin/serverApi";
import type { AdminPost } from "@/features/admin/types";
import { ArticleBody } from "@/features/posts/components/ArticleBody";
import { ArticleCover } from "@/features/posts/components/ArticleCover";
import { ArticleHeader } from "@/features/posts/components/ArticleHeader";
import { ArticleTags } from "@/features/posts/components/ArticleTags";
import { ApiError } from "@/lib/api-client";
import { isAppLocale } from "@/lib/i18n/routing";

type PostPreviewPageProps = PageProps<"/[locale]/preview/posts/[id]">;

// Drawn per request for a signed-in admin, like the project preview.
export const instant = false;

// The title (generateMetadata) and the page read the draft once per request.
const readPost = cache(getAdminPost);

async function loadDraft(id: string, locale: string): Promise<AdminPost> {
  try {
    const post = await readPost(id);
    if (!post) notFound();
    return post;
  } catch (error) {
    // The session ended: sign in, then come back to this very preview.
    if (error instanceof ApiError && error.status === 401) {
      redirect(getLoginPath(`/${locale}/preview/posts/${id}`));
    }
    throw error;
  }
}

export async function generateMetadata({ params }: PostPreviewPageProps): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const t = await getTranslations("preview");
  const post = await readPost(id).catch(() => null);
  const title = isAppLocale(locale) && post?.content.translations[locale].title;

  return {
    title: title || t("untitledPost"),
    // A draft must never reach search results.
    robots: { index: false, follow: false },
  };
}

async function PreviewContent({ params }: PostPreviewPageProps) {
  const { id } = await params;
  const locale = await getLocale();
  if (!isAppLocale(locale)) notFound();

  const draft = await loadDraft(id, locale);
  const today = new Date().toISOString().slice(0, 10);
  const post = toPreviewPost({ post: draft, locale, today });

  return (
    <>
      <PreviewBanner editorPath={getPostFormPath(id)} panel="navy" />
      <article>
        <ArticleHeader post={post} />
        <ArticleCover post={post} />
        <ArticleBody body={post.body} />
        <ArticleTags type={post.type} tags={post.tags} />
      </article>
    </>
  );
}

// /{tr|en}/preview/posts/<id>: a blog post or news draft drawn with the site's
// own article components on the sand theme (Phase 6b, Decision 3), for
// signed-in admins only (proxy.ts). No related posts: a draft has no place in the list yet.
export default function PostPreviewPage(props: PostPreviewPageProps) {
  return (
    <Suspense>
      <PreviewContent {...props} />
    </Suspense>
  );
}
