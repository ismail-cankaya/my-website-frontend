import type { Profile, SocialName, TimelineEntry, TimelineKind } from "./types";

// Small rules for how the profile appears on the site.

const SOCIAL_NAMES: readonly SocialName[] = ["github", "linkedin", "x"];

export type SocialLink = { name: SocialName; href: string };

/** The accounts that are filled in, in a fixed order. */
export function getSocialLinks(profile: Profile): SocialLink[] {
  return SOCIAL_NAMES.filter((name) => profile.links[name] !== "").map((name) => ({
    name,
    href: profile.links[name],
  }));
}

/** The bio's paragraphs: an empty line starts a new one. */
export function getParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== "");
}

/** "2021 — 2024", "2024", or "2023 — present" with the given word for "still going on". */
export function formatYears(
  { startYear, endYear }: Pick<TimelineEntry, "startYear" | "endYear">,
  present: string,
): string {
  if (endYear === startYear) return String(startYear);
  return `${startYear} — ${endYear ?? present}`;
}

// The order of the timeline's parts on the page.
const KIND_ORDER: readonly TimelineKind[] = ["work", "education", "competition", "certificate"];

export type TimelineGroup = { kind: TimelineKind; entries: TimelineEntry[] };

/** The timeline by kind; a kind without entries is left out. */
export function groupTimeline(timeline: TimelineEntry[]): TimelineGroup[] {
  return KIND_ORDER.map((kind) => ({
    kind,
    entries: timeline.filter((entry) => entry.kind === kind),
  })).filter((group) => group.entries.length > 0);
}
