import type { Metadata } from "next";

import { getArticleMetadata, getArticleStaticParams } from "@/features/posts/articleRoute";
import { ArticlePage } from "@/features/posts/components/ArticlePage";

type BlogPostPageProps = PageProps<"/[locale]/blog/[slug]">;

// Every part of this page depends on the slug, so there is no shared shell to show early.
// The pages are prerendered, so waiting for the render on navigation is quick.
export const instant = false;

export const generateStaticParams = getArticleStaticParams;

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  return getArticleMetadata("blog", slug);
}

// /tr/blog/<slug> and /en/blog/<slug>, on the sand theme
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  return <ArticlePage type="blog" slug={slug} />;
}
