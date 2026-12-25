import { revalidateTag } from "next/cache";

import { CONTENT_TAGS } from "@/lib/content-cache";
import { hasRefreshToken } from "@/lib/refresh-token";

// POST /api/refresh: drops all cached content, so the next visitor gets it fresh
// from the API. Called by scripts/start-live.mjs when the site starts: a new
// container begins with the content of the day it was built.
// (The admin panel has its own: app/admin/site-content/route.ts.)
export async function POST(request: Request): Promise<Response> {
  if (!hasRefreshToken(request)) return new Response(null, { status: 401 });

  for (const tag of Object.values(CONTENT_TAGS)) revalidateTag(tag, { expire: 0 });
  return new Response(null, { status: 204 });
}
