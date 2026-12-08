import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { PostIndex } from "@/features/posts/components/PostIndex";
import { PostsIntro } from "@/features/posts/components/PostsIntro";
import { buildAlternates } from "@/lib/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("posts.blog");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates(locale, () => "/blog"),
  };
}

// /tr/blog and /en/blog
export default function BlogPage() {
  return (
    <>
      <PostsIntro type="blog" />
      <PostIndex type="blog" />
    </>
  );
}
