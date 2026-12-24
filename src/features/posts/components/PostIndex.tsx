import { getLocale, getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";

import { getPosts } from "../api";
import type { PostType } from "../types";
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
  const [newestPost, ...olderPosts] = await getPosts(locale, type);

  if (!newestPost) return <EmptyState text={t("empty")} />;

  return (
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
}
