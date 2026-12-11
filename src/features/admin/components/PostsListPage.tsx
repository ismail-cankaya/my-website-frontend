import { PostsOverview } from "./PostsOverview";
import { parsePostsQuery } from "../postList";
import { getAdminPosts } from "../serverApi";
import type { PostType } from "../types";

type PostsListPageProps = {
  type: PostType;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// What /admin/blog and /admin/news render: one page of that type's posts,
// read on the server with the admin's session, filtered by the address.
export async function PostsListPage({ type, searchParams }: PostsListPageProps) {
  const query = parsePostsQuery(await searchParams);
  const { posts, meta } = await getAdminPosts({ type, ...query });

  return (
    <PostsOverview
      type={type}
      posts={posts}
      meta={meta}
      query={query}
      now={new Date().toISOString()}
    />
  );
}
