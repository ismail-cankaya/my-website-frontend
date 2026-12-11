import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { PostsOverview } from "@/features/admin/components/PostsOverview";
import { parsePostsQuery } from "@/features/admin/postList";
import { getAdminPosts } from "@/features/admin/serverApi";

type AdminPostsPageProps = PageProps<"/admin/posts">;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.posts");
  return { title: t("title") };
}

async function PostsContent({ searchParams }: AdminPostsPageProps) {
  const query = parsePostsQuery(await searchParams);
  const { posts, meta } = await getAdminPosts(query);

  return <PostsOverview posts={posts} meta={meta} query={query} now={new Date().toISOString()} />;
}

// /admin/posts?type=news&page=2: blog posts and news, drafts included, last changed first.
export default function AdminPostsPage(props: AdminPostsPageProps) {
  return (
    <Suspense>
      <PostsContent {...props} />
    </Suspense>
  );
}
