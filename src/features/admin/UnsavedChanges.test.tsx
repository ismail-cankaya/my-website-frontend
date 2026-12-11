import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useUnsavedChanges } from "./UnsavedChanges";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// Button.tsx also exports the site's locale-aware ButtonLink; keep that module out of the test.
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

function Editor({ isDirty }: { isDirty: boolean }) {
  useUnsavedChanges(isDirty);
  return null;
}

function leavePage(): Event {
  const event = new Event("beforeunload", { cancelable: true });
  window.dispatchEvent(event);
  return event;
}

describe("useUnsavedChanges", () => {
  it("asks the browser to warn before leaving with unsaved changes", () => {
    render(<Editor isDirty />);

    expect(leavePage().defaultPrevented).toBe(true);
  });

  it("lets the page go when everything is saved", () => {
    render(<Editor isDirty={false} />);

    expect(leavePage().defaultPrevented).toBe(false);
  });
});
