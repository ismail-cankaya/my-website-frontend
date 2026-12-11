import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";

import { deletePost, publishPost, refreshSiteContent, savePost } from "../browserApi";
import { emptyPostContent } from "../postDraft";
import type { AdminPost, PostDraftContent } from "../types";
import { PostEditor } from "./PostEditor";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// Button.tsx also exports the site's locale-aware ButtonLink; keep that module out of the test.
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

const router = { push: vi.fn(), refresh: vi.fn(), bfcacheId: "visit-1" };
vi.mock("next/navigation", () => ({
  useRouter: () => router,
}));

vi.mock("../browserApi", () => ({
  savePost: vi.fn(),
  publishPost: vi.fn(),
  unpublishPost: vi.fn(),
  discardPostChanges: vi.fn(),
  deletePost: vi.fn(),
  refreshSiteContent: vi.fn(),
}));

const saveMock = vi.mocked(savePost);
const publishMock = vi.mocked(publishPost);
const deleteMock = vi.mocked(deletePost);

function post(overrides: Partial<AdminPost> = {}): AdminPost {
  return {
    id: "b1",
    version: 2,
    status: "draft",
    hasUnpublishedChanges: true,
    publishedAt: null,
    updatedAt: "2026-12-11T10:00:00.000Z",
    updatedBy: { id: "u1", name: "Admin" },
    content: emptyPostContent("blog"),
    ...overrides,
  };
}

// The API answers a save with the stored draft and the next version.
function savedAs(version: number) {
  return async ({ content }: { content: PostDraftContent }) => post({ version, content });
}

function renderEditor(initial = post()) {
  render(<PostEditor post={initial} now="2026-12-11T12:00:00.000Z" />);
}

const titleField = () => screen.getByLabelText("postFields.title");

beforeEach(() => {
  vi.clearAllMocks();
});

describe("PostEditor", () => {
  it("shows the post's fields in both panels", async () => {
    renderEditor();

    expect(screen.getByLabelText("form.type")).toHaveValue("blog");
    expect(screen.getByLabelText("form.cover")).toHaveValue("");
    expect(screen.getByLabelText("postFields.excerpt")).toBeInTheDocument();
    expect(screen.getByLabelText("postFields.tags")).toBeInTheDocument();
    expect(await screen.findByRole("textbox", { name: "postFields.body" })).toBeInTheDocument();
    expect(screen.getByText("form.notPublishedYet")).toBeInTheDocument();
  });

  it("shows the publication date read only, and the list of the post's type", async () => {
    renderEditor(
      post({ status: "published", publishedAt: "2026-12-04", content: emptyPostContent("news") }),
    );

    expect(screen.getByText("4 Aralık 2026")).toHaveAttribute("datetime", "2026-12-04");
    expect(screen.getByRole("link", { name: "posts.title.news" })).toHaveAttribute(
      "href",
      "/admin/news",
    );
    expect(await screen.findByRole("textbox", { name: "postFields.body" })).toBeInTheDocument();
  });

  it("suggests the address from the title and saves the whole form", async () => {
    saveMock.mockImplementation(savedAs(3));
    renderEditor();

    await userEvent.type(titleField(), "Sürüm Notları");
    await userEvent.type(screen.getByLabelText("postFields.tags"), "Ürün{Enter}");
    await userEvent.selectOptions(screen.getByLabelText("form.type"), "news");
    expect(screen.getByLabelText("postFields.slug")).toHaveValue("surum-notlari");

    await userEvent.click(screen.getByRole("button", { name: "save" }));

    const sent = saveMock.mock.calls[0][0];
    expect(sent).toMatchObject({ id: "b1", version: 2 });
    expect(sent.content.type).toBe("news");
    expect(sent.content.translations.tr).toMatchObject({ slug: "surum-notlari", tags: ["Ürün"] });
    expect(screen.queryByText("unsaved")).not.toBeInTheDocument();
  });

  it("does not report unsaved changes for a loaded body", async () => {
    const content = emptyPostContent("news");
    content.translations.tr.body = {
      type: "doc",
      content: [
        { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: "Başlık" }] },
        { type: "bulletList", content: [{ type: "listItem", content: [{ type: "paragraph" }] }] },
      ],
    };
    renderEditor(post({ content }));

    await userEvent.click(await screen.findByRole("textbox", { name: "postFields.body" }));

    expect(screen.queryByText("unsaved")).not.toBeInTheDocument();
  });

  it("marks a missing body on its field and its language", async () => {
    publishMock.mockRejectedValue(
      new ApiError({
        status: 400,
        code: "VALIDATION_ERROR",
        message: "",
        details: [{ path: "translations.en.body", message: "Required" }],
      }),
    );
    renderEditor();

    await userEvent.click(screen.getByRole("button", { name: "publish" }));
    await userEvent.click(await screen.findByRole("tab", { name: "en, missingFields" }));

    const body = await screen.findByRole("textbox", { name: "postFields.body" });
    expect(screen.getByText("required")).toBeInTheDocument();
    expect(body.closest("[lang]")).toHaveAttribute("lang", "en");
  });

  it("asks with the post's own words before deleting, then goes to the list", async () => {
    deleteMock.mockResolvedValue(undefined);
    renderEditor();

    await userEvent.click(screen.getByRole("button", { name: "delete" }));
    const dialog = screen.getByRole("dialog", { name: "deletePost.title" });
    await userEvent.click(within(dialog).getByRole("button", { name: "deletePost.confirm" }));

    expect(deleteMock).toHaveBeenCalledWith("b1");
    expect(vi.mocked(refreshSiteContent)).toHaveBeenCalledWith("posts");
    expect(router.push).toHaveBeenCalledWith("/admin/blog");
  });

  it("points the preview tab at the post preview", async () => {
    const tab = { location: { href: "" }, close: vi.fn(), opener: {} };
    vi.spyOn(window, "open").mockReturnValue(tab as unknown as Window);
    renderEditor();

    await userEvent.click(screen.getByRole("button", { name: "preview" }));

    expect(saveMock).not.toHaveBeenCalled();
    expect(tab.location.href).toBe("/tr/preview/posts/b1");
  });
});
