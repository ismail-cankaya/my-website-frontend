import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { createPost } from "../browserApi";
import { NewPostButton } from "./NewPostButton";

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

describe("NewPostButton", () => {
  it("creates a draft of its type and opens it", async () => {
    vi.mocked(createPost).mockResolvedValue({ id: "n1" } as never);
    render(<NewPostButton type="news" />);

    await userEvent.click(screen.getByRole("button", { name: "new.news" }));

    expect(vi.mocked(createPost).mock.calls[0][0].type).toBe("news");
    expect(push).toHaveBeenCalledWith("/admin/posts/n1");
    expect(screen.getByRole("button", { name: "new.news" })).toBeEnabled();
  });

  it("says so when the draft cannot be created", async () => {
    vi.mocked(createPost).mockRejectedValue(new Error("offline"));
    render(<NewPostButton type="blog" />);

    await userEvent.click(screen.getByRole("button", { name: "new.blog" }));

    expect(screen.getByRole("alert")).toHaveTextContent("createFailed");
  });
});
