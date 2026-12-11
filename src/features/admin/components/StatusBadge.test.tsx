import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { StatusBadge } from "./StatusBadge";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) =>
    ({ changed: "Yayında · değişiklik var", draft: "Taslak" })[key] ?? key,
}));

describe("StatusBadge", () => {
  it("names the state in words, not only in color", () => {
    render(<StatusBadge kind="changed" />);

    expect(screen.getByText("Yayında · değişiklik var")).toBeInTheDocument();
  });
});
