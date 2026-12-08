import { useLocale, useTranslations } from "next-intl";

import { FadeIn } from "@/components/motion/FadeIn";
import { LineReveal } from "@/components/motion/LineReveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/format/formatDate";

import { POST_LIST_PATHNAMES } from "../paths";
import type { LocalizedPost } from "../types";
import styles from "./ArticleHeader.module.css";

// "Mühendislik Ekibi" -> "ME". Turkish rules for capitals (i -> İ) come from the locale.
function getInitials(name: string, locale: string): string {
  const words = name.split(/\s+/).filter(Boolean).slice(0, 2);

  return words.map((word) => word[0].toLocaleUpperCase(locale)).join("");
}

type ArticleHeaderProps = {
  post: LocalizedPost;
};

// The first screen of an article: back link, type, date, reading time,
// title, excerpt and author. Uses the CSS-only animations (visible before JavaScript).
export function ArticleHeader({ post }: ArticleHeaderProps) {
  const t = useTranslations("posts");
  const locale = useLocale();
  const isCompanyAuthor = post.author === siteConfig.name;

  return (
    <header className={styles.header}>
      <Container width="narrow">
        <FadeIn>
          <ArrowLink href={POST_LIST_PATHNAMES[post.type]} direction="back">
            {t(`${post.type}.back`)}
          </ArrowLink>
          <p className={`small muted ${styles.meta}`}>
            <Tag>{t(`types.${post.type}`)}</Tag>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
            <span aria-hidden="true">·</span>
            <span>{t("readingTime", { minutes: post.readingMinutes })}</span>
          </p>
        </FadeIn>
        <LineReveal lines={[post.title]} className={`h1 ${styles.title}`} />
        <FadeIn delay={400}>
          <p className={`lead muted ${styles.excerpt}`}>{post.excerpt}</p>
          <div className={styles.author}>
            <span className={styles.avatar} aria-hidden="true">
              {getInitials(post.author, locale)}
            </span>
            <div>
              <p className={styles.authorName}>{post.author}</p>
              {!isCompanyAuthor && <p className="small muted">{siteConfig.name}</p>}
            </div>
          </div>
        </FadeIn>
      </Container>
    </header>
  );
}
