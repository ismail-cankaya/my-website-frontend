import { Reveal } from "@/components/motion/Reveal";

import type { LocalizedPost } from "../types";
import { PostRow } from "./PostRow";
import styles from "./PostList.module.css";

type PostListProps = {
  posts: LocalizedPost[];
  label: string;
  headingLevel?: "h2" | "h3";
};

// Posts as rows between thin lines. Rows fade in one after another.
export function PostList({ posts, label, headingLevel }: PostListProps) {
  return (
    <ul className={styles.list} aria-label={label}>
      {posts.map((post, index) => (
        <li key={post.id}>
          <Reveal index={index}>
            <PostRow post={post} headingLevel={headingLevel} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
