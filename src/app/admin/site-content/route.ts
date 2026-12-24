import { revalidateTag } from "next/cache";

import { getCurrentAdmin } from "@/features/admin/serverApi";
import { CONTENT_TAGS, isContentKind, type ContentKind } from "@/lib/content-cache";

// POST /admin/site-content  { "kind": "projects" | "posts" | "profile" }
// After a change in the panel that the site shows (publish, unpublish, delete,
// reorder, saving the profile), the site's cached content of that kind is dropped: the next visitor
// gets it fresh from the API.
// A Route Handler, not a Server Action: there the revalidation would also re-render
// the open editor page, and its form (key={version}) would start over.
// Only a signed-in admin may ask. The session cookie is SameSite=Strict, so another
// site cannot send this request on the admin's behalf.

async function readKind(request: Request): Promise<ContentKind | null> {
  try {
    const body: unknown = await request.json();
    const kind = typeof body === "object" && body !== null && "kind" in body ? body.kind : null;
    return isContentKind(kind) ? kind : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<Response> {
  const admin = await getCurrentAdmin();
  if (!admin) return new Response(null, { status: 401 });

  const kind = await readKind(request);
  if (!kind) return new Response(null, { status: 400 });

  // expire 0: no visitor is served the old content again, not even once.
  revalidateTag(CONTENT_TAGS[kind], { expire: 0 });
  return new Response(null, { status: 204 });
}
