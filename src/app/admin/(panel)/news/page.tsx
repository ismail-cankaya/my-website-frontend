import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { PostsListPage } from "@/features/admin/components/PostsListPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.posts");
  return { title: t("title.news") };
}

// /admin/news?status=draft&page=2: news, drafts included, last changed first.
export default function AdminNewsPage({ searchParams }: PageProps<"/admin/news">) {
  return (
    <Suspense>
      <PostsListPage type="news" searchParams={searchParams} />
    </Suspense>
  );
}
