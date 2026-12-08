import type { Metadata } from "next";

import { getArticleMetadata, getArticleStaticParams } from "@/features/posts/articleRoute";
import { ArticlePage } from "@/features/posts/components/ArticlePage";

type NewsPostPageProps = PageProps<"/[locale]/news/[slug]">;

// Every part of this page depends on the slug, so there is no shared shell to show early.
// The pages are prerendered, so waiting for the render on navigation is quick.
export const instant = false;

export const generateStaticParams = getArticleStaticParams;

export async function generateMetadata({ params }: NewsPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  return getArticleMetadata("news", slug);
}

// /tr/haberler/<slug> and /en/news/<slug>, on the sand theme
export default async function NewsPostPage({ params }: NewsPostPageProps) {
  const { slug } = await params;

  return <ArticlePage type="news" slug={slug} />;
}
