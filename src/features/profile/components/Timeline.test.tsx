import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { TimelineEntry } from "../types";
import { Timeline } from "./Timeline";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

const ENTRY: TimelineEntry = {
  kind: "education",
  startYear: 2023,
  endYear: null,
  url: "https://example.edu",
  title: "Bilgisayar Mühendisliği",
  place: "Örnek Üniversitesi",
  description: "",
};

describe("Timeline", () => {
  it("shows an entry with its years, place and link", () => {
    render(<Timeline entries={[ENTRY]} />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("kinds.education");
    expect(screen.getByText("2023 — present")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: ENTRY.title })).toHaveAttribute("href", ENTRY.url);
  });

  it("shows nothing at all without entries", () => {
    const { container } = render(<Timeline entries={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
});
