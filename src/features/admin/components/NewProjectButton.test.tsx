import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { createProject } from "../browserApi";
import { NewProjectButton } from "./NewProjectButton";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// Button.tsx also exports the site's locale-aware ButtonLink; keep that module out of the test.
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

vi.mock("../browserApi", () => ({
  createProject: vi.fn(),
}));

describe("NewProjectButton", () => {
  it("opens the new project and is ready again (the list page may be kept)", async () => {
    vi.mocked(createProject).mockResolvedValue({ id: "new-id" } as never);
    render(<NewProjectButton />);

    await userEvent.click(screen.getByRole("button", { name: "newProject" }));

    expect(push).toHaveBeenCalledWith("/admin/projects/new-id");
    expect(screen.getByRole("button", { name: "newProject" })).toBeEnabled();
  });
});
