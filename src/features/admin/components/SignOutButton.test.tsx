import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { signOut } from "../browserApi";
import { SignOutButton } from "./SignOutButton";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

vi.mock("../browserApi", () => ({
  signOut: vi.fn(),
}));

describe("SignOutButton", () => {
  it("opens the sign-in page and is ready again (the panel may be kept)", async () => {
    vi.mocked(signOut).mockResolvedValue(undefined);
    render(<SignOutButton />);

    await userEvent.click(screen.getByRole("button", { name: "signOut" }));

    expect(replace).toHaveBeenCalledWith("/admin/login");
    expect(screen.getByRole("button", { name: "signOut" })).toBeEnabled();
  });
});
