import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { DraftState } from "../types";
import { ActionBar, type ActionBarProps } from "./ActionBar";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// Button.tsx also exports the site's locale-aware ButtonLink; keep that module out of the test.
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

const draft: DraftState = {
  id: "p1",
  version: 1,
  status: "draft",
  hasUnpublishedChanges: true,
  publishedAt: null,
  updatedAt: "2026-12-11T10:00:00.000Z",
  updatedBy: { id: "u1", name: "Admin" },
};

function renderBar(props: Partial<ActionBarProps> = {}) {
  const noop = vi.fn();
  render(
    <ActionBar
      section={{ label: "Projeler", href: "/admin/projects" }}
      title="Görev Takibi"
      state={draft}
      isDirty={false}
      pending={null}
      lastDone={null}
      now="2026-12-11T12:00:00.000Z"
      onSave={noop}
      onPublish={noop}
      onPreview={noop}
      onDiscard={noop}
      onUnpublish={noop}
      onDelete={noop}
      {...props}
    />,
  );
}

describe("ActionBar", () => {
  it("hides discard and unpublish for a draft that was never published", () => {
    renderBar();

    expect(screen.queryByRole("button", { name: "discard" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "unpublish" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "publish" })).toBeEnabled();
  });

  it("shows both for a published project with changes", () => {
    renderBar({ state: { ...draft, status: "published" }, isDirty: true });

    expect(screen.getByRole("button", { name: "discard" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "unpublish" })).toBeInTheDocument();
    expect(screen.getByText("unsaved")).toBeInTheDocument();
  });

  it("marks every action unavailable while one runs and names the running one", () => {
    renderBar({ pending: "publish" });

    expect(screen.getByRole("button", { name: "publishing" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    for (const name of ["save", "preview", "delete"]) {
      expect(screen.getByRole("button", { name })).toHaveAttribute("aria-disabled", "true");
    }
  });

  it("keeps the keyboard focus on the running action and ignores presses", async () => {
    const onSave = vi.fn();
    renderBar({ pending: "save", onSave });
    const save = screen.getByRole("button", { name: "saving" });

    save.focus();
    await userEvent.keyboard("{Enter}");

    expect(save).toHaveFocus();
    expect(onSave).not.toHaveBeenCalled();
  });
});
