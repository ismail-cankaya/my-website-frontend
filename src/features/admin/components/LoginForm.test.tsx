import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";

import { signIn } from "../browserApi";
import { LoginForm } from "./LoginForm";

// Keys stand in for the Turkish texts: the test checks which message is shown.
vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

const replace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

// Button.tsx also exports ButtonLink, built on the site's language-aware Link.
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

vi.mock("../browserApi", () => ({
  signIn: vi.fn(),
}));

const signInMock = vi.mocked(signIn);

async function fillAndSubmit() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("email"), "a@b.c");
  await user.type(screen.getByLabelText("password"), "pw");
  await user.click(screen.getByRole("button", { name: "submit" }));
}

beforeEach(() => {
  replace.mockReset();
  signInMock.mockReset();
});

describe("LoginForm", () => {
  it("signs in and goes to the next page", async () => {
    signInMock.mockResolvedValue({ id: "u1", email: "a@b.c", name: "Admin" });
    render(<LoginForm next="/admin/projects/abc" />);

    await fillAndSubmit();

    expect(signInMock).toHaveBeenCalledWith("a@b.c", "pw");
    expect(replace).toHaveBeenCalledWith("/admin/projects/abc");
  });

  it("shows the wrong-password message and clears the password", async () => {
    signInMock.mockRejectedValue(
      new ApiError({ status: 401, code: "INVALID_CREDENTIALS", message: "Wrong" }),
    );
    render(<LoginForm next="/admin/projects" />);

    await fillAndSubmit();

    expect(await screen.findByRole("alert")).toHaveTextContent("errors.invalidCredentials");
    expect(screen.getByLabelText("password")).toHaveValue("");
    expect(screen.getByLabelText("email")).toHaveValue("a@b.c");
    expect(replace).not.toHaveBeenCalled();
  });

  it("disables the button while signing in", async () => {
    signInMock.mockReturnValue(new Promise(() => {}));
    render(<LoginForm next="/admin/projects" />);

    await fillAndSubmit();

    expect(screen.getByRole("button", { name: "submitting" })).toBeDisabled();
  });

  it("forgets the password and is ready again after signing in (the page may be kept)", async () => {
    signInMock.mockResolvedValue({ id: "u1", email: "a@b.c", name: "Admin" });
    render(<LoginForm next="/admin/projects" />);

    await userEvent.type(screen.getByLabelText("email"), "a@b.c");
    await userEvent.type(screen.getByLabelText("password"), "pw");
    await userEvent.click(screen.getByRole("button", { name: "submit" }));

    expect(screen.getByLabelText("password")).toHaveValue("");
    expect(screen.getByRole("button", { name: "submit" })).toBeEnabled();
  });
});
