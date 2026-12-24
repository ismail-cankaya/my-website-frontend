import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { MessagesOverview } from "@/features/admin/components/MessagesOverview";
import { parsePostsQuery } from "@/features/admin/postList";
import { getAdminMessages } from "@/features/admin/serverApi";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.messages");
  return { title: t("title") };
}

type SearchParams = PageProps<"/admin/messages">["searchParams"];

async function Messages({ searchParams }: { searchParams: SearchParams }) {
  const { page } = parsePostsQuery(await searchParams);
  const { messages, meta } = await getAdminMessages(page);

  return <MessagesOverview messages={messages} meta={meta} now={new Date().toISOString()} />;
}

// /admin/messages?page=2: what visitors sent with the contact form.
export default function AdminMessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  return (
    <Suspense>
      <Messages searchParams={searchParams} />
    </Suspense>
  );
}
