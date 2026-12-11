import { cookies } from "next/headers";

import { ApiError, getApiUrl, requestJson } from "@/lib/api-client";

import { SESSION_COOKIE } from "./session";
import type { AdminProject, AdminProjectSummary, AdminUser } from "./types";

// Admin reads made on the server (Server Components). The browser's session
// cookie arrives with the page request; it is forwarded to the API as is.
// Server-only: cookies() exists only while the server renders a request.

async function getFromApi<T>(path: string): Promise<T> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;
  const headers = session ? { Cookie: `${SESSION_COOKIE}=${session}` } : undefined;

  return requestJson<T>(`${getApiUrl()}/api/v1${path}`, { headers });
}

function isStatus(error: unknown, ...statuses: number[]): boolean {
  return error instanceof ApiError && statuses.includes(error.status);
}

/** The signed-in admin, or null when there is no valid session. */
export async function getCurrentAdmin(): Promise<AdminUser | null> {
  try {
    const data = await getFromApi<{ user: AdminUser }>("/auth/me");
    return data.user;
  } catch (error) {
    if (isStatus(error, 401)) return null;
    throw error;
  }
}

export function getAdminProjects(): Promise<AdminProjectSummary[]> {
  return getFromApi<AdminProjectSummary[]>("/admin/projects");
}

/** One project's draft, or null when there is no such project (404, or 400 for a bad id). */
export async function getAdminProject(id: string): Promise<AdminProject | null> {
  try {
    return await getFromApi<AdminProject>(`/admin/projects/${encodeURIComponent(id)}`);
  } catch (error) {
    if (isStatus(error, 400, 404)) return null;
    throw error;
  }
}
