import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { emptyProjectContent } from "../projectDraft";
import type { AdminProject } from "../types";
import { ProjectEditor } from "./ProjectEditor";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

function project(): AdminProject {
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
  };
}

describe("ProjectEditor", () => {
  it("suggests the address from the title", async () => {
    render(<ProjectEditor project={project()} />);

    await userEvent.type(screen.getByLabelText("fields.title"), "Görev Takibi");

    expect(screen.getByLabelText("fields.slug")).toHaveValue("gorev-takibi");
  });

  it("keeps each language's texts when switching tabs", async () => {
    render(<ProjectEditor project={project()} />);
    await userEvent.type(screen.getByLabelText("fields.title"), "Görev");

    await userEvent.click(screen.getByRole("tab", { name: "en" }));
    expect(screen.getByLabelText("fields.title")).toHaveValue("");
    await userEvent.type(screen.getByLabelText("fields.title"), "Tasks");

    await userEvent.click(screen.getByRole("tab", { name: "tr" }));
    expect(screen.getByLabelText("fields.title")).toHaveValue("Görev");
  });
});
