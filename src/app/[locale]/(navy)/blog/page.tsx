import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { PostIndex } from "@/features/posts/components/PostIndex";
import { PostsIntro } from "@/features/posts/components/PostsIntro";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("posts.blog");

  const metadata = buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    hrefFor: () => "/blog",
  });

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { "application/rss+xml": `/${locale}/rss.xml` },
    },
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
