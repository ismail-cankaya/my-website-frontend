import type { ProductMockVariant } from "@/components/ui/ProductMock";
import type { PostBody, PostType } from "@/features/posts/types";
import type { SocialName, TimelineKind } from "@/features/profile/types";
import type { ProjectLinks } from "@/features/projects/types";
import type { PageMeta } from "@/lib/api-client";
import type { MetricFormat } from "@/lib/format/formatMetric";
import type { AppLocale } from "@/lib/i18n/routing";
import type { ContentImage } from "@/lib/media";

// The admin API's contract (my-website-docs/phases/phase-5b-admin-api.md).
// Mirrors the backend: projects.admin.types.ts, projects.draft.schema.ts, shared/drafts.ts
// and, further down, the post equivalents.

export type { ContentImage, MetricFormat, ProjectLinks };

// The ready-made drawings a project can use instead of an uploaded picture.
export type MockVisual = ProductMockVariant;

export const MOCK_VISUALS: readonly MockVisual[] = ["dashboard", "list", "grid", "code", "chart"];
export const METRIC_FORMATS: readonly MetricFormat[] = ["number", "percent", "multiplier"];

// draft: never published · published: on the site · unpublished: taken down.
export type DraftStatus = "draft" | "published" | "unpublished";

export type DraftState = {
  id: string;
  version: number;
  status: DraftStatus;
  hasUnpublishedChanges: boolean;
  // "2026-12-04", or null if it has never been published.
  publishedAt: string | null;
  // Full ISO time of the last save.
  updatedAt: string;
  updatedBy: { id: string; name: string } | null;
};

export type AdminUser = {
  id: string;
  email: string;
  name: string;
};

// Everything that is written differently in each language.
export type ProjectDraftTranslation = {
  slug: string;
  title: string;
  category: string;
  headline: string;
  summary: string;
  platform: string;
  role: string;
  problem: string;
  solution: string;
  result: string;
  imageAlt: string;
};

export type ProjectTextField = keyof ProjectDraftTranslation;

// A number is stored once; only its label is written in each language.
export type ProjectDraftMetric = {
  value: number | null;
  format: MetricFormat;
  decimals: number | null;
  label: Record<AppLocale, string>;
};

// A draft may be half written: empty texts, no year, no drawing.
export type ProjectDraftContent = {
  year: number | null;
  technologies: string[];
  isFeatured: boolean;
  visual: MockVisual | null;
  image: ContentImage | null;
  links: ProjectLinks;
  translations: Record<AppLocale, ProjectDraftTranslation>;
  metrics: ProjectDraftMetric[];
};

export type AdminProject = DraftState & {
  sortOrder: number;
  content: ProjectDraftContent;
};

export type AdminProjectSummary = DraftState & {
  sortOrder: number;
  titles: Record<AppLocale, string>;
};

// The backend's limits (projects.draft.schema.ts → MAX), used as maxLength in the form.
export const PROJECT_LIMITS = {
  technologies: 20,
  metrics: 6,
  technology: 50,
  metricLabel: 100,
  link: 500,
} as const;

export const PROJECT_TEXT_LIMITS: Record<ProjectTextField, number> = {
  slug: 200,
  title: 200,
  category: 100,
  headline: 300,
  summary: 2000,
  platform: 100,
  role: 200,
  problem: 5000,
  solution: 5000,
  result: 5000,
  imageAlt: 300,
};

// ---------------------------------------------------------------------------
// Posts (Phase 6b). Mirrors the backend: posts.admin.types.ts, posts.draft.schema.ts.
// ---------------------------------------------------------------------------

export type { PostType };

export const POST_TYPES: readonly PostType[] = ["blog", "news"];

// Everything that is written differently in each language. The body is the
// Tiptap document in the site's own shape (features/posts/types.ts).
export type PostDraftTranslation = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  tags: string[];
  imageAlt: string;
  body: PostBody;
};

// The fields the form shows as plain text boxes.
export type PostTextField = "title" | "slug" | "excerpt" | "author" | "imageAlt";

// A draft may be half written: empty texts, an empty body, no cover.
export type PostDraftContent = {
  type: PostType;
  cover: MockVisual | null;
  image: ContentImage | null;
  translations: Record<AppLocale, PostDraftTranslation>;
};

export type AdminPost = DraftState & {
  content: PostDraftContent;
};

export type AdminPostSummary = DraftState & {
  type: PostType;
  titles: Record<AppLocale, string>;
};

// The backend's limits (posts.draft.schema.ts → MAX, richText.schema.ts).
export const POST_LIMITS = {
  tags: 10,
  tag: 40,
  figureCaption: 300,
  imageAlt: 300,
  link: 2000,
} as const;

export const POST_TEXT_LIMITS: Record<PostTextField, number> = {
  slug: 200,
  title: 200,
  excerpt: 500,
  author: 100,
  imageAlt: 300,
};

// ---------------------------------------------------------------------------
// Uploaded files (Phase 7b). Mirrors the backend: media.types.ts, media.schema.ts.
// ---------------------------------------------------------------------------

export type MediaItem = {
  id: string;
  kind: "IMAGE" | "DOCUMENT";
  name: string;
  // Pictures have a size; documents do not.
  width: number | null;
  height: number | null;
  byteSize: number;
  createdAt: string;
};

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"] as const;
export const DOCUMENT_TYPE = "application/pdf";

// ---------------------------------------------------------------------------
// Contact messages (Phase 7c). Mirrors the backend: ContactMessage in schema.prisma.
// ---------------------------------------------------------------------------

export type AdminMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  // The language of the page it was written on.
  locale: AppLocale;
  isRead: boolean;
  createdAt: string;
};

export type MessagesMeta = PageMeta & { unread: number };

// ---------------------------------------------------------------------------
// The profile (Phase 7e). Mirrors the backend: profile.content.schema.ts.
// ---------------------------------------------------------------------------

export const TIMELINE_KINDS: readonly TimelineKind[] = [
  "work",
  "education",
  "competition",
  "certificate",
];

type InEachLanguage<T> = Record<AppLocale, T>;

export type ProfileSkillGroup = { title: InEachLanguage<string>; items: string[] };

export type ProfileTimelineEntry = {
  kind: TimelineKind;
  // null only while the form is being filled in: the API asks for it.
  startYear: number | null;
  // null: still going on.
  endYear: number | null;
  url: string;
  title: InEachLanguage<string>;
  place: InEachLanguage<string>;
  description: InEachLanguage<string>;
};

export type AdminProfileContent = {
  photo: ContentImage | null;
  email: string;
  links: Record<SocialName, string>;
  skills: ProfileSkillGroup[];
  timeline: ProfileTimelineEntry[];
  translations: InEachLanguage<{
    headline: string;
    location: string;
    bio: string;
    photoAlt: string;
    // The id of an uploaded PDF.
    cv: string | null;
  }>;
};

export type AdminProfile = {
  version: number;
  content: AdminProfileContent;
  updatedAt: string | null;
};

export const PROFILE_LIMITS = {
  email: 200,
  link: 500,
  headline: 200,
  location: 100,
  bio: 5000,
  photoAlt: 300,
  skillGroups: 10,
  skillsInGroup: 30,
  skillTitle: 100,
  skill: 50,
  timeline: 50,
  title: 200,
  place: 200,
  description: 2000,
} as const;
