import { cacheLife, cacheTag } from "next/cache";

import { requestJson } from "@/lib/api-client";
import { CONTENT_TAGS } from "@/lib/content-cache";
import type { AppLocale } from "@/lib/i18n/routing";
import { publicApiUrl } from "@/lib/public-api";

import type { Profile } from "./types";

// Facade: the only door to the profile. Cached like the other content; saving
// the profile in the panel empties the cache at once (tag "profile").

export async function getProfile(locale: AppLocale): Promise<Profile> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.profile);

  return requestJson<Profile>(publicApiUrl("/profile", { locale }));
}
