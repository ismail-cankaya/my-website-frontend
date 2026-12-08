import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { ReadingProgress } from "@/components/motion/ReadingProgress";
import { redirect } from "@/lib/i18n/navigation";

import { findPostAddress, getPost, getRelatedPosts } from "../api";
import { getPostHref } from "../paths";
import type { PostType } from "../types";
import { ArticleBody } from "./ArticleBody";
import { ArticleCover } from "./ArticleCover";
import { ArticleHeader } from "./ArticleHeader";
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
  const post = await getPost(locale, type, slug);

  if (!post) {
    // The slug may belong to the other language (language switch) or to the other type.
    // Send the visitor to the post's real address; otherwise there is no such post.
    const address = await findPostAddress(locale, slug);
    if (address) {
      redirect({ href: getPostHref(address.type, address.slug), locale });
    }
    notFound();
  }

  const relatedPosts = await getRelatedPosts(locale, post.id);

  return (
    <>
      <ReadingProgress />
      <article>
        <ArticleHeader post={post} />
        <ArticleCover post={post} />
        <ArticleBody body={post.body} />
        <ArticleTags tags={post.tags} />
      </article>
      <RelatedPosts posts={relatedPosts} />
    </>
  );
}
