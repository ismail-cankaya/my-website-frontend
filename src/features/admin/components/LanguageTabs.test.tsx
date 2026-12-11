import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { LanguageTabs } from "./LanguageTabs";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

describe("LanguageTabs", () => {
  it("moves to the next language with the right arrow key", async () => {
    const onChange = vi.fn();
    render(<LanguageTabs active="tr" onChange={onChange} invalid={{ tr: false, en: false }} />);

    await userEvent.click(screen.getByRole("tab", { name: "tr" }));
    await userEvent.keyboard("{ArrowRight}");

    expect(onChange).toHaveBeenCalledWith("en");
  });

  it("marks the selected tab", () => {
    render(<LanguageTabs active="en" onChange={vi.fn()} invalid={{ tr: false, en: false }} />);

    expect(screen.getByRole("tab", { name: "en" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "tr" })).toHaveAttribute("aria-selected", "false");
  });

  it("tells screen readers which language has missing fields", () => {
    render(<LanguageTabs active="tr" onChange={vi.fn()} invalid={{ tr: false, en: true }} />);

    expect(screen.getByRole("tab", { name: "en, missingFields" })).toBeInTheDocument();
  });
});
