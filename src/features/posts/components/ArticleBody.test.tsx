import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  bold,
  bulletList,
  callout,
  codeBlock,
  doc,
  figure,
  heading,
  link,
  paragraph,
  quote,
} from "../mock-data/builders";
import { ArticleBody } from "./ArticleBody";
import { isSafeHref } from "./RichText";

describe("ArticleBody", () => {
  it("draws every block type with its own element", () => {
    const body = doc(
      heading("Measure first"),
      paragraph("Some ", bold("bold"), " text and a ", link("link", "https://example.com"), "."),
      quote("A quote."),
      bulletList("First", "Second"),
      codeBlock("const answer = 42;"),
      callout("A note."),
      figure("grid", "A caption."),
    );

    render(<ArticleBody body={body} />);

    expect(screen.getByRole("heading", { level: 2, name: "Measure first" })).toBeInTheDocument();
    expect(screen.getByText("bold").tagName).toBe("STRONG");
    expect(screen.getByRole("link", { name: "link" })).toHaveAttribute(
      "href",
      "https://example.com",
    );
    expect(screen.getByText("A quote.").closest("blockquote")).not.toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("const answer = 42;").closest("pre")).not.toBeNull();
    expect(screen.getByRole("note")).toHaveTextContent("A note.");
    expect(screen.getByRole("figure")).toHaveTextContent("A caption.");
  });

  it("shows text, never markup, from the body", () => {
    render(<ArticleBody body={doc(paragraph("<b>not bold</b>"))} />);

    expect(screen.getByText("<b>not bold</b>")).toBeInTheDocument();
  });

  it("turns an unsafe link into plain text", () => {
    render(<ArticleBody body={doc(paragraph(link("click", "javascript:alert(1)")))} />);

    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("click")).toBeInTheDocument();
  });
});

describe("isSafeHref", () => {
  it("allows web, mail and same-site addresses", () => {
    expect(isSafeHref("https://example.com")).toBe(true);
    expect(isSafeHref("mailto:hello@example.com")).toBe(true);
    expect(isSafeHref("/tr/projeler")).toBe(true);
  });

  it("blocks scripts and protocol-relative addresses", () => {
    expect(isSafeHref("javascript:alert(1)")).toBe(false);
    expect(isSafeHref("//evil.example")).toBe(false);
    // Browsers read a backslash after the first slash as "//", another site's address.
    expect(isSafeHref("/\\evil.example")).toBe(false);
  });
});
