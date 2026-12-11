import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { PostsListPage } from "@/features/admin/components/PostsListPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.posts");
  return { title: t("title.blog") };
}

// /admin/blog?status=draft&page=2: blog posts, drafts included, last changed first.
export default function AdminBlogPage({ searchParams }: PageProps<"/admin/blog">) {
  return (
    <Suspense>
      <PostsListPage type="blog" searchParams={searchParams} />
    </Suspense>
  );
}
