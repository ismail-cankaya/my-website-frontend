import type { ContentImage } from "@/lib/media";

// The person behind the site, in one language. Mirrors the backend's
// LocalizedProfile (profile.types.ts). An empty text, list or null means
// "not filled in": the site leaves that part out instead of inventing something.

export type TimelineKind = "education" | "work" | "competition" | "certificate";

export type TimelineEntry = {
  kind: TimelineKind;
  startYear: number;
  // null: still going on.
  endYear: number | null;
  url: string;
  title: string;
  place: string;
  description: string;
};

export type SkillGroup = { title: string; items: string[] };

export type SocialName = "github" | "linkedin" | "x";

export type Profile = {
  photo: ContentImage | null;
  photoAlt: string;
  headline: string;
  location: string;
  // Paragraphs are separated by an empty line.
  bio: string;
  email: string;
  links: Record<SocialName, string>;
  // The id of the CV (PDF) in this language.
  cv: string | null;
  skills: SkillGroup[];
  // Newest first.
  timeline: TimelineEntry[];
};

export const EMPTY_PROFILE: Profile = {
  photo: null,
  photoAlt: "",
  headline: "",
  location: "",
  bio: "",
  email: "",
  links: { github: "", linkedin: "", x: "" },
  cv: null,
  skills: [],
  timeline: [],
};
