import { getLocale, getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { getLatestPosts } from "../api";
import { PostList } from "./PostList";
import styles from "./LatestPosts.module.css";

// Home page section: the three newest posts (blog and news mixed) on a light panel.
export async function LatestPosts() {
  const locale = await getLocale();
  const t = await getTranslations("posts.latest");
  const posts = await getLatestPosts(locale);

  if (posts.length === 0) return null;

  return (
    <section className={styles.section}>
      <Panel tone="sand">
        <Reveal>
          <SectionHeading
            title={t("title")}
            action={<ArrowLink href="/blog">{t("action")}</ArrowLink>}
          />
        </Reveal>
        <PostList posts={posts} label={t("title")} />
      </Panel>
    </section>
  );
}
