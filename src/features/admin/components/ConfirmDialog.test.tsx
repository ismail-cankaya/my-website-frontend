import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ConfirmDialog } from "./ConfirmDialog";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// Button.tsx also exports the site's locale-aware ButtonLink; keep that module out of the test.
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

function renderDialog() {
  const handlers = { onConfirm: vi.fn(), onCancel: vi.fn() };
  render(
    <ConfirmDialog
      open
      title="Silinsin mi?"
      body="Geri alınamaz."
      confirmLabel="Sil"
      tone="danger"
      {...handlers}
    />,
  );
  return handlers;
}

describe("ConfirmDialog", () => {
  it("cancels on Escape (the browser's cancel event)", () => {
    const { onCancel, onConfirm } = renderDialog();

    screen.getByRole("dialog").dispatchEvent(new Event("cancel", { cancelable: true }));

    expect(onCancel).toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("starts with the focus on the safe choice", () => {
    renderDialog();

    expect(screen.getByRole("button", { name: "cancel" })).toHaveFocus();
  });

  it("confirms with its button", async () => {
    const { onConfirm } = renderDialog();

    await userEvent.click(screen.getByRole("button", { name: "Sil" }));

    expect(onConfirm).toHaveBeenCalled();
  });
});
