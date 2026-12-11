import { describe, expect, it } from "vitest";

import { formatUpdatedAt, getDisplayTitle, getStatusKind } from "./display";

describe("getDisplayTitle", () => {
  it("prefers the Turkish title, then the English one", () => {
    expect(getDisplayTitle({ tr: "Görev Takibi", en: "Task" }, "Adsız proje")).toBe("Görev Takibi");
    expect(getDisplayTitle({ tr: "  ", en: "Task" }, "Adsız proje")).toBe("Task");
  });

  it("falls back when both are empty", () => {
    expect(getDisplayTitle({ tr: "", en: " " }, "Adsız proje")).toBe("Adsız proje");
  });
});

describe("getStatusKind", () => {
  it("tells the four states apart", () => {
    expect(getStatusKind({ status: "draft", hasUnpublishedChanges: true })).toBe("draft");
    expect(getStatusKind({ status: "published", hasUnpublishedChanges: false })).toBe("published");
    expect(getStatusKind({ status: "published", hasUnpublishedChanges: true })).toBe("changed");
    expect(getStatusKind({ status: "unpublished", hasUnpublishedChanges: true })).toBe(
      "unpublished",
    );
  });
});

describe("formatUpdatedAt", () => {
  const now = new Date("2026-12-11T12:00:00.000Z");

  function ago(milliseconds: number): string {
    return new Date(now.getTime() - milliseconds).toISOString();
  }

  it("says 'şimdi' within a minute", () => {
    expect(formatUpdatedAt(ago(30_000), now)).toBe("şimdi");
  });

  it("counts minutes and hours", () => {
    expect(formatUpdatedAt(ago(5 * 60_000), now)).toBe("5 dakika önce");
    expect(formatUpdatedAt(ago(2 * 3_600_000), now)).toBe("2 saat önce");
  });

  it("says 'dün' for one day", () => {
    expect(formatUpdatedAt(ago(26 * 3_600_000), now)).toBe("dün");
  });

  it("shows the date after a week", () => {
    expect(formatUpdatedAt("2026-12-01T09:00:00.000Z", now)).toBe("1 Ara 2026");
  });
});
