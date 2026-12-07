import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

import { LanguageSwitcher } from "./LanguageSwitcher";

// Pretend the visitor is on /tr/projects.
vi.mock("next-intl", () => ({
  useLocale: () => "tr",
  useTranslations: () => (key: string) =>
    ({ label: "Dil seçimi", tr: "Türkçe", en: "English" })[key],
}));

// Simplified Link: builds "/<locale><href>" like the real one does.
vi.mock("@/lib/i18n/navigation", () => ({
  usePathname: () => "/projects",
  Link: ({ href, locale, ...rest }: ComponentProps<"a"> & { locale: string }) => (
    <a href={`/${locale}${String(href)}`} {...rest} />
  ),
}));

describe("LanguageSwitcher", () => {
  it("links to the same page in every language", () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole("link", { name: "Türkçe" })).toHaveAttribute("href", "/tr/projects");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/projects");
  });

  it("marks only the current language", () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole("link", { name: "Türkçe" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "English" })).not.toHaveAttribute("aria-current");
  });

  it("is labelled for screen readers", () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole("navigation", { name: "Dil seçimi" })).toBeInTheDocument();
  });
});
