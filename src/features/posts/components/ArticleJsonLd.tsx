import { useLocale } from "next-intl";

import { getPathname } from "@/lib/i18n/navigation";
import { getImageUrl } from "@/lib/media";
import { absoluteUrl } from "@/lib/seo/absoluteUrl";
import { JsonLd } from "@/lib/seo/JsonLd";

import { getPostHref } from "../paths";
import type { LocalizedPost } from "../types";

type ArticleJsonLdProps = {
  post: LocalizedPost;
};

// The article's facts for search engines: title, date, author, picture.
export function ArticleJsonLd({ post }: ArticleJsonLdProps) {
  const locale = useLocale();

  return (
    <JsonLd
      data={{
        "@type": post.type === "blog" ? "BlogPosting" : "NewsArticle",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        inLanguage: locale,
        author: { "@type": "Person", name: post.author },
        mainEntityOfPage: absoluteUrl(
          getPathname({ locale, href: getPostHref(post.type, post.slug) }),
        ),
        ...(post.image && { image: absoluteUrl(getImageUrl(post.image)) }),
      }}
    />
  );
}
