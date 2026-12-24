import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

import { LanguageSwitcher } from "./LanguageSwitcher";

// Pretend the visitor is on /tr/projeler/gorev-takibi.
vi.mock("next-intl", () => ({
  useLocale: () => "tr",
  useTranslations: () => (key: string) =>
    ({ label: "Dil seçimi", tr: "Türkçe", en: "English" })[key],
}));

vi.mock("next/navigation", () => ({
  useParams: () => ({ locale: "tr", slug: "gorev-takibi" }),
}));

type TestHref = { pathname: string; params: Record<string, string> };

// Simplified Link: fills [slug] in the pathname and adds the locale, like the real one.
vi.mock("@/lib/i18n/navigation", () => ({
  usePathname: () => "/projects/[slug]",
  Link: ({
    href,
    locale,
    ...rest
  }: Omit<ComponentProps<"a">, "href"> & {
    href: TestHref;
    locale: string;
  }) => <a href={`/${locale}${href.pathname.replace("[slug]", href.params.slug)}`} {...rest} />,
}));

describe("LanguageSwitcher", () => {
  it("links to the same page in every language", () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole("link", { name: "TR, Türkçe" })).toHaveAttribute(
      "href",
      "/tr/projects/gorev-takibi",
    );
    expect(screen.getByRole("link", { name: "EN, English" })).toHaveAttribute(
      "href",
      "/en/projects/gorev-takibi",
    );
  });

  it("marks only the current language", () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole("link", { name: "TR, Türkçe" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(screen.getByRole("link", { name: "EN, English" })).not.toHaveAttribute("aria-current");
  });

  it("is labelled for screen readers", () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole("navigation", { name: "Dil seçimi" })).toBeInTheDocument();
  });
});
