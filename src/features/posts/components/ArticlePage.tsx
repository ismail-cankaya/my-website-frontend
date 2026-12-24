import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { redirect } from "@/lib/i18n/navigation";

import { getPost, getRelatedPosts } from "../api";
import { getPostHref } from "../paths";
import type { PostType } from "../types";
import { ArticleBody } from "./ArticleBody";
import { ArticleCover } from "./ArticleCover";
import { ArticleHeader } from "./ArticleHeader";
import { ArticleJsonLd } from "./ArticleJsonLd";
import { ArticleTags } from "./ArticleTags";
import { RelatedPosts } from "./RelatedPosts";

type ArticlePageProps = {
  type: PostType;
  slug: string;
};

// Everything a blog or news article page shows. Both route files render this,
// so the two pages can never drift apart.
export async function ArticlePage({ type, slug }: ArticlePageProps) {
  const locale = await getLocale();
  const post = await getPost(locale, slug);

  if (!post) notFound();

  // The slug may belong to the other language (language switch) or the post to
  // the other type: send the visitor to the post's real address.
  if (post.type !== type || post.slug !== slug) {
    redirect({ href: getPostHref(post.type, post.slug), locale });
  }

  const relatedPosts = await getRelatedPosts(locale, post.id);

  return (
    <>
      <ArticleJsonLd post={post} />
      <ReadingProgress />
      <article>
        <ArticleHeader post={post} />
        <ArticleCover post={post} />
        <ArticleBody body={post.body} />
        <ArticleTags tags={post.tags} type={post.type} />
      </article>
      <RelatedPosts posts={relatedPosts} />
    </>
  );
}
