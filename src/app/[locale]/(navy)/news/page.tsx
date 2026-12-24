import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { PostIndex } from "@/features/posts/components/PostIndex";
import { PostsIntro } from "@/features/posts/components/PostsIntro";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("posts.news");

  return buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    hrefFor: () => "/news",
  });
}

// /tr/haberler and /en/news
export default function NewsPage() {
  return (
    <>
      <PostsIntro type="news" />
      <PostIndex type="news" />
    </>
  );
}
