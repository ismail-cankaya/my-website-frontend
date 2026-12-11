import type { ProductMockVariant } from "@/components/ui/ProductMock";
import type { MetricFormat } from "@/lib/format/formatMetric";
import type { AppLocale } from "@/lib/i18n/routing";

// The admin API's contract (my-website-docs/phases/phase-5b-admin-api.md).
// Mirrors the backend: projects.admin.types.ts, projects.draft.schema.ts, shared/drafts.ts.

export type { MetricFormat };

// The ready-made drawings a project can use instead of a real image (Phase 7b).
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
};
