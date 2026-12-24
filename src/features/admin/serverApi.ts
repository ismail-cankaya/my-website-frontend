import { cookies } from "next/headers";

import { ApiError, getApiUrl, requestJson, requestPage, type PageMeta } from "@/lib/api-client";

import { SESSION_COOKIE } from "./session";
import type {
  AdminMessage,
  AdminPost,
  AdminPostSummary,
  AdminProfile,
  AdminProject,
  AdminProjectSummary,
  AdminUser,
  DraftStatus,
  MessagesMeta,
  PostType,
} from "./types";

// Admin reads made on the server (Server Components). The browser's session
// cookie arrives with the page request; it is forwarded to the API as is.
// Server-only: cookies() exists only while the server renders a request.

async function sessionHeaders(): Promise<HeadersInit | undefined> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;
  return session ? { Cookie: `${SESSION_COOKIE}=${session}` } : undefined;
}

async function getFromApi<T>(path: string): Promise<T> {
  return requestJson<T>(`${getApiUrl()}/api/v1${path}`, { headers: await sessionHeaders() });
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

// The admin post list's page size; the API allows up to 50.
export const POSTS_PAGE_SIZE = 20;

type AdminPostsQuery = { type: PostType; status?: DraftStatus; page: number };

/** One page of blog posts or news, drafts included, last changed first; optionally one status only. */
export async function getAdminPosts({
  type,
  status,
  page,
}: AdminPostsQuery): Promise<{ posts: AdminPostSummary[]; meta: PageMeta }> {
  const query = new URLSearchParams({
    type,
    page: String(page),
    pageSize: String(POSTS_PAGE_SIZE),
  });
  if (status) query.set("status", status);

  const url = `${getApiUrl()}/api/v1/admin/posts?${query.toString()}`;
  const { data, meta } = await requestPage<AdminPostSummary>(url, {
    headers: await sessionHeaders(),
  });
  return { posts: data, meta };
}

/** One post's draft, or null when there is no such post (404, or 400 for a bad id). */
export async function getAdminPost(id: string): Promise<AdminPost | null> {
  try {
    return await getFromApi<AdminPost>(`/admin/posts/${encodeURIComponent(id)}`);
  } catch (error) {
    if (isStatus(error, 400, 404)) return null;
    throw error;
  }
}

type MessagesPage = { messages: AdminMessage[]; meta: MessagesMeta };

/** One page of contact messages, newest first, with the unread count. */
export async function getAdminMessages(page: number, pageSize = 20): Promise<MessagesPage> {
  const url = `${getApiUrl()}/api/v1/admin/messages?page=${page}&pageSize=${pageSize}`;
  const { data, meta } = await requestPage<AdminMessage, MessagesMeta>(url, {
    headers: await sessionHeaders(),
  });
  return { messages: data, meta };
}

/** How many messages wait to be read: the number next to "Mesajlar" in the menu. */
export async function getUnreadMessageCount(): Promise<number> {
  const { meta } = await getAdminMessages(1, 1);
  return meta.unread;
}

/** The profile with both languages; an empty one before the first save. */
export function getAdminProfile(): Promise<AdminProfile> {
  return getFromApi<AdminProfile>("/admin/profile");
}
