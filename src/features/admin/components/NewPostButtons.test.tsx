import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { createPost } from "../browserApi";
import { NewPostButtons } from "./NewPostButtons";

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
  createPost: vi.fn(),
}));

describe("NewPostButtons", () => {
  it("creates a draft of the chosen type and opens it", async () => {
    vi.mocked(createPost).mockResolvedValue({ id: "n1" } as never);
    render(<NewPostButtons />);

    await userEvent.click(screen.getByRole("button", { name: "newNews" }));

    expect(vi.mocked(createPost).mock.calls[0][0].type).toBe("news");
    expect(push).toHaveBeenCalledWith("/admin/posts/n1");
    expect(screen.getByRole("button", { name: "newNews" })).toBeEnabled();
  });

  it("says so when the draft cannot be created", async () => {
    vi.mocked(createPost).mockRejectedValue(new Error("offline"));
    render(<NewPostButtons />);

    await userEvent.click(screen.getByRole("button", { name: "newBlog" }));

    expect(screen.getByRole("alert")).toHaveTextContent("createFailed");
  });
});
