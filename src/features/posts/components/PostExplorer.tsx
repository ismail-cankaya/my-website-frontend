"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { TextField } from "@/components/ui/TextField";

import { filterPosts, getAllTags, isFiltering } from "../filterPosts";
import type { PostSummary } from "../types";
import styles from "./PostExplorer.module.css";
import { PostList } from "./PostList";
import { TagFilter } from "./TagFilter";

type PostExplorerProps = {
  posts: PostSummary[];
  // The page as it is without a filter, drawn by the server.
  children: ReactNode;
};

type ExplorerProps = PostExplorerProps & {
  // The chosen tag, or "".
  tag: string;
};

function Explorer({ posts, children, tag }: ExplorerProps) {
  const t = useTranslations("posts.explorer");
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const filter = { query, tag };
  const filtering = isFiltering(filter);
  const results = filtering ? filterPosts(posts, filter, locale) : [];

  return (
    <>
      <Container className={styles.controls}>
        <search className={styles.search}>
          <TextField
            type="search"
            label={t("search")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </search>
        <TagFilter tags={getAllTags(posts, locale)} current={tag} />
        <p role="status" className="small muted">
          {filtering && t("results", { count: results.length })}
        </p>
      </Container>
      {filtering ? (
        <Container className={styles.results}>
          <PostList posts={results} label={t("resultsLabel")} headingLevel="h2" />
        </Container>
      ) : (
        children
      )}
    </>
  );
}

function ExplorerFromAddress(props: PostExplorerProps) {
  const tag = useSearchParams().get("tag") ?? "";
  return <Explorer {...props} tag={tag} />;
}

// Search and tag filter over the blog list. The tag is in the address
// (/tr/blog?tag=Mimari), so it can be linked to; the search text is not.
// The address is known only in the browser: until then the plain page is shown.
export function PostExplorer(props: PostExplorerProps) {
  return (
    <Suspense fallback={<Explorer {...props} tag="" />}>
      <ExplorerFromAddress {...props} />
    </Suspense>
  );
}
