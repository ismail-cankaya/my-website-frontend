import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { PostSummary } from "../types";
import { PostExplorer } from "./PostExplorer";

const address = { search: "" };
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(address.search) }));
vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { count?: number }) =>
    values?.count === undefined ? key : `${key}:${values.count}`,
  useLocale: () => "tr",
}));
vi.mock("@/lib/i18n/navigation", () => ({
  Link: ({ children, href }: ComponentProps<"a"> & { href: unknown }) => (
    <a href={JSON.stringify(href)}>{children}</a>
  ),
}));

function post(id: string, title: string, tags: string[]): PostSummary {
  const texts = { slug: id, title, excerpt: "", author: "A", tags, imageAlt: "" };
  const shared = { id, type: "blog", publishedAt: "2026-12-01", cover: "code", image: null };
  return { ...texts, ...shared, slugs: { tr: id, en: id } } as PostSummary;
}

const POSTS = [post("a", "Test yazmak", ["Test"]), post("b", "Modüller", ["Mimari"])];

function renderExplorer() {
  render(
    <PostExplorer posts={POSTS}>
      <p>whole list</p>
    </PostExplorer>,
  );
}

beforeEach(() => {
  address.search = "";
});

describe("PostExplorer", () => {
  it("shows the server's page until something is searched", async () => {
    renderExplorer();
    expect(screen.getByText("whole list")).toBeInTheDocument();

    await userEvent.type(screen.getByRole("searchbox"), "modül");

    expect(screen.queryByText("whole list")).toBeNull();
    expect(screen.getByRole("heading", { name: "Modüller" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("results:1");
  });

  it("filters by the tag in the address", () => {
    address.search = "tag=Test";
    renderExplorer();

    expect(screen.getAllByRole("heading").map((item) => item.textContent)).toEqual(["Test yazmak"]);
  });
});
