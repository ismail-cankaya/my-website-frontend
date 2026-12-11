import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";

import { deleteProject, publishProject, refreshSiteContent, saveProject } from "../browserApi";
import { emptyProjectContent } from "../projectDraft";
import type { AdminProject, ProjectDraftContent } from "../types";
import { ProjectEditor } from "./ProjectEditor";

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
  saveProject: vi.fn(),
  publishProject: vi.fn(),
  unpublishProject: vi.fn(),
  refreshSiteContent: vi.fn(),
  discardProjectChanges: vi.fn(),
  deleteProject: vi.fn(),
}));

const saveMock = vi.mocked(saveProject);
const publishMock = vi.mocked(publishProject);
const refreshSiteMock = vi.mocked(refreshSiteContent);
const deleteMock = vi.mocked(deleteProject);

function project(overrides: Partial<AdminProject> = {}): AdminProject {
  return {
    id: "p1",
    version: 3,
    status: "draft",
    hasUnpublishedChanges: true,
    publishedAt: null,
    updatedAt: "2026-12-11T10:00:00.000Z",
    updatedBy: { id: "u1", name: "Admin" },
    sortOrder: 0,
    content: emptyProjectContent(),
    ...overrides,
  };
}

// The API answers a save with the stored draft and the next version.
function savedAs(version: number) {
  return async ({ content }: { content: ProjectDraftContent }) => project({ version, content });
}

function renderEditor(initial = project()) {
  render(<ProjectEditor project={initial} now="2026-12-11T12:00:00.000Z" />);
}

function titleField() {
  return screen.getByLabelText("fields.title");
}

beforeEach(() => {
  vi.clearAllMocks();
  router.bfcacheId = "visit-1";
});

describe("ProjectEditor", () => {
  it("suggests the address from the title", async () => {
    renderEditor();

    await userEvent.type(titleField(), "Görev Takibi");

    expect(screen.getByLabelText("fields.slug")).toHaveValue("gorev-takibi");
  });

  it("starts again from the saved draft on a new visit (Next.js keeps the page)", async () => {
    const initial = project();
    const { rerender } = render(<ProjectEditor project={initial} now="2026-12-11T12:00:00.000Z" />);
    await userEvent.type(titleField(), "Vazgeçildi");

    router.bfcacheId = "visit-2";
    rerender(<ProjectEditor project={initial} now="2026-12-11T12:00:00.000Z" />);

    expect(titleField()).toHaveValue("");
  });

  it("keeps each language's texts when switching tabs", async () => {
    renderEditor();
    await userEvent.type(titleField(), "Görev");

    await userEvent.click(screen.getByRole("tab", { name: "en" }));
    expect(titleField()).toHaveValue("");
    await userEvent.type(titleField(), "Tasks");

    await userEvent.click(screen.getByRole("tab", { name: "tr" }));
    expect(titleField()).toHaveValue("Görev");
  });

  it("saves the whole form with the version it started from", async () => {
    saveMock.mockImplementation(savedAs(4));
    renderEditor();
    await userEvent.type(titleField(), "Görev");
    expect(screen.getByText("unsaved")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "save" }));

    const sent = saveMock.mock.calls[0][0];
    expect(sent).toMatchObject({ id: "p1", version: 3 });
    expect(sent.content.translations.tr.title).toBe("Görev");
    expect(screen.queryByText("unsaved")).not.toBeInTheDocument();
  });

  it("saves before publishing when there are unsaved changes", async () => {
    saveMock.mockImplementation(savedAs(4));
    publishMock.mockResolvedValue(project({ version: 5, status: "published" }));
    renderEditor();
    await userEvent.type(titleField(), "Görev");

    await userEvent.click(screen.getByRole("button", { name: "publish" }));

    expect(publishMock).toHaveBeenCalledWith({ id: "p1", version: 4 });
    expect(saveMock.mock.invocationCallOrder[0]).toBeLessThan(
      publishMock.mock.invocationCallOrder[0],
    );
    expect(refreshSiteMock).toHaveBeenCalledWith("projects");
  });

  it("reports publishing as done even when the site's cache cannot be refreshed", async () => {
    publishMock.mockResolvedValue(project({ version: 5, status: "published" }));
    refreshSiteMock.mockRejectedValueOnce(
      new ApiError({ status: 0, code: "NETWORK_ERROR", message: "" }),
    );
    renderEditor();

    await userEvent.click(screen.getByRole("button", { name: "publish" }));

    expect(await screen.findByText("done.publish")).toHaveAttribute("role", "status");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows publish errors on their fields and tabs", async () => {
    publishMock.mockRejectedValue(
      new ApiError({
        status: 400,
        code: "VALIDATION_ERROR",
        message: "",
        details: [{ path: "translations.en.title", message: "Required" }],
      }),
    );
    renderEditor();

    await userEvent.click(screen.getByRole("button", { name: "publish" }));

    expect(await screen.findByRole("tab", { name: "en, missingFields" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("messages.notReady");
    await userEvent.click(screen.getByRole("tab", { name: "en, missingFields" }));
    expect(titleField()).toHaveAccessibleDescription("required");
  });

  it("keeps what was typed when the session has ended", async () => {
    saveMock.mockRejectedValue(new ApiError({ status: 401, code: "UNAUTHORIZED", message: "" }));
    renderEditor();
    await userEvent.type(titleField(), "Görev");

    await userEvent.click(screen.getByRole("button", { name: "save" }));

    expect(await screen.findByText("message")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /signIn/ })).toHaveAttribute(
      "href",
      "/admin/login?next=%2Fadmin%2Fprojects%2Fp1",
    );
    expect(titleField()).toHaveValue("Görev");
  });

  it("opens the conflict dialog on EDIT_CONFLICT and keeps the form on close", async () => {
    saveMock.mockRejectedValue(new ApiError({ status: 409, code: "EDIT_CONFLICT", message: "" }));
    renderEditor();
    await userEvent.type(titleField(), "Görev");

    await userEvent.click(screen.getByRole("button", { name: "save" }));
    const dialog = await screen.findByRole("dialog", { name: "conflict.title" });
    await userEvent.click(within(dialog).getByRole("button", { name: "conflict.close" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(titleField()).toHaveValue("Görev");
    expect(router.refresh).not.toHaveBeenCalled();
  });

  it("opens the preview tab before saving and points it at the preview", async () => {
    const tab = { location: { href: "" }, close: vi.fn(), opener: {} };
    const openMock = vi.spyOn(window, "open").mockReturnValue(tab as unknown as Window);
    saveMock.mockImplementation(savedAs(4));
    renderEditor();
    await userEvent.type(titleField(), "Görev");

    await userEvent.click(screen.getByRole("button", { name: "preview" }));

    expect(openMock.mock.invocationCallOrder[0]).toBeLessThan(saveMock.mock.invocationCallOrder[0]);
    expect(tab.location.href).toBe("/tr/preview/projects/p1");
  });

  it("closes the preview tab when saving fails", async () => {
    const tab = { location: { href: "" }, close: vi.fn(), opener: {} };
    vi.spyOn(window, "open").mockReturnValue(tab as unknown as Window);
    saveMock.mockRejectedValue(new ApiError({ status: 500, code: "UNKNOWN", message: "" }));
    renderEditor();
    await userEvent.type(titleField(), "Görev");

    await userEvent.click(screen.getByRole("button", { name: "preview" }));

    expect(tab.close).toHaveBeenCalled();
    expect(tab.location.href).toBe("");
  });

  it("asks before deleting", async () => {
    deleteMock.mockResolvedValue(undefined);
    renderEditor();

    await userEvent.click(screen.getByRole("button", { name: "delete" }));
    await userEvent.click(screen.getByRole("button", { name: "cancel" }));
    expect(deleteMock).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "delete" }));
    await userEvent.click(screen.getByRole("button", { name: "delete.confirm" }));

    expect(deleteMock).toHaveBeenCalledWith("p1");
    expect(router.push).toHaveBeenCalledWith("/admin/projects");
  });
});
