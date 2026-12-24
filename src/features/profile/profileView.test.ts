import { describe, expect, it } from "vitest";

import { formatYears, getParagraphs, getSocialLinks, groupTimeline } from "./profileView";
import { EMPTY_PROFILE, type TimelineEntry, type TimelineKind } from "./types";

function entry(kind: TimelineKind, title: string): TimelineEntry {
  return { kind, title, startYear: 2024, endYear: null, url: "", place: "", description: "" };
}

describe("profile view", () => {
  it("lists only the accounts that are filled in", () => {
    const links = { github: "https://github.com/a", linkedin: "", x: "" };

    expect(getSocialLinks({ ...EMPTY_PROFILE, links })).toEqual([
      { name: "github", href: "https://github.com/a" },
    ]);
  });

  it("splits the bio at empty lines", () => {
    expect(getParagraphs("Bir.\nDevamı.\n\n\nİki.\n")).toEqual(["Bir.\nDevamı.", "İki."]);
    expect(getParagraphs("")).toEqual([]);
  });

  it("writes years, also while something is still going on", () => {
    expect(formatYears({ startYear: 2021, endYear: 2024 }, "devam")).toBe("2021 — 2024");
    expect(formatYears({ startYear: 2024, endYear: 2024 }, "devam")).toBe("2024");
    expect(formatYears({ startYear: 2023, endYear: null }, "devam")).toBe("2023 — devam");
  });

  it("groups the timeline by kind and leaves out empty kinds", () => {
    const groups = groupTimeline([entry("education", "Okul"), entry("work", "İş")]);

    expect(groups.map((group) => group.kind)).toEqual(["work", "education"]);
  });
});
