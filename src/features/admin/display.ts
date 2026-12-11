import type { AppLocale } from "@/lib/i18n/routing";

import type { DraftState } from "./types";

// Small rules for how drafts appear in the panel (list rows, action bar).

/** The Turkish title, else the English one, else the given "untitled" text. */
export function getDisplayTitle(titles: Record<AppLocale, string>, untitled: string): string {
  return titles.tr.trim() || titles.en.trim() || untitled;
}

// "changed": on the site, but the draft has edits the site does not show yet.
export type StatusKind = "draft" | "published" | "changed" | "unpublished";

export function getStatusKind(
  state: Pick<DraftState, "status" | "hasUnpublishedChanges">,
): StatusKind {
  if (state.status === "published" && state.hasUnpublishedChanges) return "changed";
  return state.status;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

const relativeTime = new Intl.RelativeTimeFormat("tr", { numeric: "auto" });
const shortDate = new Intl.DateTimeFormat("tr", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Istanbul",
});

/** "şimdi", "5 dakika önce", "2 saat önce", "dün", then the date ("1 Ara 2026"). */
export function formatUpdatedAt(iso: string, now: Date): string {
  const date = new Date(iso);
  const elapsed = now.getTime() - date.getTime();

  if (elapsed < MINUTE) return relativeTime.format(0, "second");
  if (elapsed < HOUR) return relativeTime.format(-Math.floor(elapsed / MINUTE), "minute");
  if (elapsed < DAY) return relativeTime.format(-Math.floor(elapsed / HOUR), "hour");
  if (elapsed < WEEK) return relativeTime.format(-Math.floor(elapsed / DAY), "day");
  return shortDate.format(date);
}
