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

type ResultsProps = PostExplorerProps & {
  query: string;
  // The chosen tag, or "".
  tag: string;
};

function Results({ posts, children, query, tag }: ResultsProps) {
  const t = useTranslations("posts.explorer");
  const locale = useLocale();
  const filter = { query, tag };
  const filtering = isFiltering(filter);
  const results = filtering ? filterPosts(posts, filter, locale) : [];

  return (
    <>
      <Container className={styles.filter}>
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

function ResultsFromAddress(props: Omit<ResultsProps, "tag">) {
  const tag = useSearchParams().get("tag") ?? "";
  return <Results {...props} tag={tag} />;
}

// Search and tag filter over the blog list. The tag is in the address
// (/tr/blog?tag=Mimari), so it can be linked to; the search text is not.
// The address is known only in the browser: until then the plain page is shown.
// The search box stays outside Suspense: replacing it would lose what was typed.
export function PostExplorer(props: PostExplorerProps) {
  const t = useTranslations("posts.explorer");
  const [query, setQuery] = useState("");

  return (
    <>
      <Container>
        <search className={styles.search}>
          <TextField
            type="search"
            label={t("search")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </search>
      </Container>
      <Suspense fallback={<Results {...props} query={query} tag="" />}>
        <ResultsFromAddress {...props} query={query} />
      </Suspense>
    </>
  );
}
