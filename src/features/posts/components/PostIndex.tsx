import { getLocale, getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

import { getPosts } from "../api";
import type { PostType } from "../types";
import { PostExplorer } from "./PostExplorer";
import { PostHighlight } from "./PostHighlight";
import { PostList } from "./PostList";
import styles from "./PostIndex.module.css";

type PostIndexProps = {
  type: PostType;
};

// The body of a list page: the newest post large, the others as rows below it.
export async function PostIndex({ type }: PostIndexProps) {
  const locale = await getLocale();
  const t = await getTranslations(`posts.${type}`);
  const posts = await getPosts(locale, type);
  const [newestPost, ...olderPosts] = posts;

  if (!newestPost) return <EmptyState text={t("empty")} />;

  const list = (
    <section className={styles.section}>
      <Reveal>
        <PostHighlight post={newestPost} />
      </Reveal>
      {olderPosts.length > 0 && (
        <Container className={styles.list}>
          <PostList posts={olderPosts} label={t("listLabel")} headingLevel="h2" />
        </Container>
      )}
    </section>
  );

  // Few news items: only the blog is searched.
  return type === "blog" ? <PostExplorer posts={posts}>{list}</PostExplorer> : list;
}
