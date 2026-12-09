import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

import type { LocalizedPost } from "../types";
import { PostCard } from "./PostCard";
import styles from "./RelatedPosts.module.css";

type RelatedPostsProps = {
  posts: LocalizedPost[];
};

// "More posts" at the end of an article, so the reader has somewhere to go next.
export function RelatedPosts({ posts }: RelatedPostsProps) {
  const t = useTranslations("posts.related");

  if (posts.length === 0) return null;

  return (
    <section className={styles.section}>
      <Container>
        <Reveal>
          <SectionHeading
            title={t("title")}
            action={<ArrowLink href="/blog">{t("action")}</ArrowLink>}
          />
        </Reveal>
        <ul className={styles.grid}>
          {posts.map((post, index) => (
            <li key={post.id}>
              <Reveal index={index} className={styles.item}>
                <PostCard post={post} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
