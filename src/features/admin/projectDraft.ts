import type { ProjectDraftContent, ProjectDraftTranslation } from "./types";

function emptyTranslation(): ProjectDraftTranslation {
  return {
    slug: "",
    title: "",
    category: "",
    headline: "",
    summary: "",
    platform: "",
    role: "",
    problem: "",
    solution: "",
    result: "",
    imageAlt: "",
  };
}

/**
 * A brand-new project: every key is there, nothing is filled in. The API's
 * loose draft check accepts it; publishing asks for the rest later.
 */
export function emptyProjectContent(): ProjectDraftContent {
  return {
    year: null,
    technologies: [],
    isFeatured: false,
    visual: null,
    image: null,
    links: { repository: "", live: "", download: "" },
    translations: { tr: emptyTranslation(), en: emptyTranslation() },
    metrics: [],
  };
}
