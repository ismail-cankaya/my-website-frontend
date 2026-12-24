import type { ProductMockVariant } from "@/components/ui/ProductMock";
import type { MetricFormat } from "@/lib/format/formatMetric";
import type { AppLocale } from "@/lib/i18n/routing";
import type { ContentImage } from "@/lib/media";

// The contract between the site and the API (my-website-docs/architecture.md).
// The API's public project endpoints answer in exactly this shape.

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
  // What the uploaded picture shows; empty when it is decoration only.
  imageAlt: string;
  metrics: ProjectMetric[];
};

// Full https addresses; an empty one is not shown.
export type ProjectLinks = {
  repository: string;
  live: string;
  download: string;
};

// What every language of a project shares.
export type ProjectSharedFields = {
  id: string;
  year: number;
  technologies: string[];
  isFeatured: boolean;
  // Lower number = shown first.
  order: number;
  visual: ProductMockVariant;
  // Shown instead of the drawing.
  image: ContentImage | null;
  links: ProjectLinks;
};

// A project as components receive it: in one language,
// plus the slug of every language for the language switch and hreflang links.
export type LocalizedProject = ProjectSharedFields &
  ProjectTranslation & {
    slugs: Record<AppLocale, string>;
  };
