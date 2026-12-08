import type { ProductMockVariant } from "@/components/ui/ProductMock";
import type { MetricFormat } from "@/lib/format/formatMetric";
import type { AppLocale } from "@/lib/i18n/routing";

// The contract between the site and the API (my-website-docs/architecture.md).
// The mock data follows exactly this shape, so Phase 7 only swaps the data source.

// A number shown in the "results" part of a project: "%40 less time".
export type ProjectMetric = {
  value: number;
  format?: MetricFormat;
  decimals?: number;
  label: string;
};

// Everything that is written differently in each language, including the address.
export type ProjectTranslation = {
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
  metrics: ProjectMetric[];
};

// A project as it is stored: shared fields + one translation per language.
export type Project = {
  id: string;
  year: number;
  technologies: string[];
  isFeatured: boolean;
  // Lower number = shown first.
  order: number;
  visual: ProductMockVariant;
  translations: Record<AppLocale, ProjectTranslation>;
};

// A project as components receive it: already in one language,
// plus the slug of every language for the language switch and hreflang links.
export type LocalizedProject = Omit<Project, "translations"> &
  ProjectTranslation & {
    slugs: Record<AppLocale, string>;
  };
