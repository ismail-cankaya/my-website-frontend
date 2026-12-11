import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminPostSummary } from "../types";
import { PostsOverview } from "./PostsOverview";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, unknown>) =>
    values ? `${key}:${JSON.stringify(values)}` : key,
}));

// NewPostButton needs the router and the API; the list page is tested without it.
vi.mock("./NewPostButton", () => ({ NewPostButton: () => null }));

const summary: AdminPostSummary = {
  id: "b1",
  version: 1,
  status: "published",
  hasUnpublishedChanges: true,
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-11T11:00:00.000Z",
  updatedBy: null,
  type: "news",
  titles: { tr: "", en: "Launch" },
};

const NOW = "2026-12-11T12:00:00.000Z";

describe("PostsOverview", () => {
  it("lists posts with their title and state under the type's title", () => {
    render(
      <PostsOverview
        type="news"
        posts={[summary]}
        meta={{ page: 1, pageSize: 20, total: 1 }}
        query={{ page: 1 }}
        now={NOW}
      />,
    );

    expect(screen.getByRole("heading", { name: "title.news" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Launch" })).toHaveAttribute("href", "/admin/posts/b1");
    expect(screen.getByText("changed")).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "pagination" })).not.toBeInTheDocument();
  });

  it("marks the current status filter and keeps it in the page links", () => {
    render(
      <PostsOverview
        type="news"
        posts={[summary]}
        meta={{ page: 2, pageSize: 20, total: 45 }}
        query={{ status: "published", page: 2 }}
        now={NOW}
      />,
    );

    expect(screen.getByRole("link", { name: "filters.published" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "filters.all" })).toHaveAttribute(
      "href",
      "/admin/news",
    );
    expect(screen.getByRole("link", { name: "previousPage" })).toHaveAttribute(
      "href",
      "/admin/news?status=published",
    );
    expect(screen.getByRole("link", { name: "nextPage" })).toHaveAttribute(
      "href",
      "/admin/news?status=published&page=3",
    );
    expect(screen.getByText('pageOf:{"page":2,"pages":3}')).toBeInTheDocument();
  });

  it("says when the list or a filter has no posts", () => {
    const { rerender } = render(
      <PostsOverview
        type="blog"
        posts={[]}
        meta={{ page: 1, pageSize: 20, total: 0 }}
        query={{ page: 1 }}
        now={NOW}
      />,
    );
    expect(screen.getByText("empty.blog")).toBeInTheDocument();

    rerender(
      <PostsOverview
        type="blog"
        posts={[]}
        meta={{ page: 1, pageSize: 20, total: 0 }}
        query={{ status: "draft", page: 1 }}
        now={NOW}
      />,
    );
    expect(screen.getByText("emptyFiltered")).toBeInTheDocument();
  });
});
