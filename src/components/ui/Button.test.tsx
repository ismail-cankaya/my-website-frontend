import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

import { Button, ButtonLink } from "./Button";

// The real Link needs the Next.js router; a plain <a> is enough to test our styling logic.
vi.mock("@/lib/i18n/navigation", () => ({
  Link: ({ href, ...rest }: ComponentProps<"a">) => <a href={String(href)} {...rest} />,
}));

describe("Button", () => {
  it("is a plain button by default, so it never submits a form by accident", () => {
    render(<Button>Gönder</Button>);

    const button = screen.getByRole("button", { name: "Gönder" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("button", "primary");
  });

  it("applies the ghost variant and the small size", () => {
    render(
      <Button variant="ghost" size="small">
        İptal
      </Button>,
    );

    expect(screen.getByRole("button", { name: "İptal" })).toHaveClass("ghost", "small");
  });

  it("can be disabled", () => {
    render(<Button disabled>Kaydet</Button>);

    expect(screen.getByRole("button", { name: "Kaydet" })).toBeDisabled();
  });
});

describe("ButtonLink", () => {
  it("renders a link that looks like a button", () => {
    render(<ButtonLink href="/projects">Projeler</ButtonLink>);

    const link = screen.getByRole("link", { name: "Projeler" });
    expect(link).toHaveAttribute("href", "/projects");
    expect(link).toHaveClass("button", "primary");
  });
});
