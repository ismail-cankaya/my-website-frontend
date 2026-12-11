import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";

import { refreshSiteContent, reorderProjects } from "../browserApi";
import type { AdminProjectSummary } from "../types";
import { ProjectList } from "./ProjectList";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, string>) =>
    values?.title ? `${key}:${values.title}` : key,
}));

const refresh = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));

vi.mock("../browserApi", () => ({
  reorderProjects: vi.fn(),
  refreshSiteContent: vi.fn(),
}));

const reorderMock = vi.mocked(reorderProjects);
const refreshSiteMock = vi.mocked(refreshSiteContent);

function summary(id: string, title: string, sortOrder: number): AdminProjectSummary {
  return {
    id,
    version: 1,
    status: "draft",
    hasUnpublishedChanges: true,
    publishedAt: null,
    updatedAt: "2026-12-11T10:00:00.000Z",
    updatedBy: { id: "u1", name: "Admin" },
    sortOrder,
    titles: { tr: title, en: "" },
  };
}

const projects = [summary("a", "Alfa", 0), summary("b", "Beta", 1), summary("c", "Gama", 2)];

function rowTitles(): string[] {
  return screen.getAllByRole("listitem").map((row) => within(row).getByRole("link").textContent);
}

beforeEach(() => {
  reorderMock.mockReset();
  refresh.mockReset();
  refreshSiteMock.mockReset();
  refreshSiteMock.mockResolvedValue(undefined);
});

describe("ProjectList", () => {
  it("disables moving the first up and the last down", () => {
    render(<ProjectList projects={projects} now="2026-12-11T12:00:00.000Z" />);

    expect(screen.getByRole("button", { name: "moveUp:Alfa" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "moveDown:Gama" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "moveDown:Alfa" })).toBeEnabled();
  });

  it("moves a project down and saves the new order", async () => {
    reorderMock.mockResolvedValue(undefined);
    render(<ProjectList projects={projects} now="2026-12-11T12:00:00.000Z" />);

    await userEvent.click(screen.getByRole("button", { name: "moveDown:Alfa" }));

    expect(reorderMock).toHaveBeenCalledWith(["b", "a", "c"]);
    expect(rowTitles()).toEqual(["Beta", "Alfa", "Gama"]);
    expect(refreshSiteMock).toHaveBeenCalledWith("projects");
    expect(refresh).toHaveBeenCalled();
  });

  it("keeps the new order when the site's cache cannot be refreshed", async () => {
    reorderMock.mockResolvedValue(undefined);
    refreshSiteMock.mockRejectedValue(
      new ApiError({ status: 0, code: "NETWORK_ERROR", message: "" }),
    );
    render(<ProjectList projects={projects} now="2026-12-11T12:00:00.000Z" />);

    await userEvent.click(screen.getByRole("button", { name: "moveDown:Alfa" }));

    expect(rowTitles()).toEqual(["Beta", "Alfa", "Gama"]);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("disables every move button while saving", async () => {
    reorderMock.mockReturnValue(new Promise(() => {}));
    render(<ProjectList projects={projects} now="2026-12-11T12:00:00.000Z" />);

    await userEvent.click(screen.getByRole("button", { name: "moveDown:Alfa" }));

    for (const button of screen.getAllByRole("button")) {
      expect(button).toBeDisabled();
    }
  });

  it("shows the new list when the page sends one (a kept page, revisited)", () => {
    const { rerender } = render(<ProjectList projects={projects} now="2026-12-11T12:00:00.000Z" />);

    rerender(
      <ProjectList
        projects={[...projects, summary("d", "Delta", 3)]}
        now="2026-12-11T12:00:00.000Z"
      />,
    );

    expect(rowTitles()).toEqual(["Alfa", "Beta", "Gama", "Delta"]);
  });

  it("puts the old order back and shows a message when saving fails", async () => {
    reorderMock.mockRejectedValue(new ApiError({ status: 500, code: "UNKNOWN", message: "" }));
    render(<ProjectList projects={projects} now="2026-12-11T12:00:00.000Z" />);

    await userEvent.click(screen.getByRole("button", { name: "moveUp:Gama" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("orderFailed");
    expect(rowTitles()).toEqual(["Alfa", "Beta", "Gama"]);
  });
});
