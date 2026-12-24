import { requestJson } from "@/lib/api-client";
import type { ContentKind } from "@/lib/content-cache";

import type {
  AdminPost,
  AdminProfile,
  AdminProfileContent,
  AdminProject,
  AdminUser,
  MediaItem,
  PostDraftContent,
  ProjectDraftContent,
} from "./types";

// Admin requests sent from the browser (Client Components). The address is the
// site's own /api/v1: next.config.ts forwards it to the API, so the browser
// sees one address (same-origin), sends the session cookie and an Origin header.

const AUTH = "/api/v1/auth";
const PROJECTS = "/api/v1/admin/projects";
const POSTS = "/api/v1/admin/posts";
const MESSAGES = "/api/v1/admin/messages";
const MEDIA = "/api/v1/admin/media";

function post<T>(url: string, body?: unknown): Promise<T> {
  return requestJson<T>(url, {
    method: "POST",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function put<T>(url: string, body: unknown): Promise<T> {
  return requestJson<T>(url, { method: "PUT", body: JSON.stringify(body) });
}

export async function signIn(email: string, password: string): Promise<AdminUser> {
  const data = await post<{ user: AdminUser }>(`${AUTH}/login`, { email, password });
  return data.user;
}

export function signOut(): Promise<void> {
  return post<void>(`${AUTH}/logout`);
}

export function createProject(content: ProjectDraftContent): Promise<AdminProject> {
  return post<AdminProject>(PROJECTS, { content });
}

type SaveInput<Content> = {
  id: string;
  // The version the form started from: an older one is refused (EDIT_CONFLICT).
  version: number;
  content: Content;
};

type SaveProjectInput = SaveInput<ProjectDraftContent>;

export function saveProject({ id, version, content }: SaveProjectInput): Promise<AdminProject> {
  return put<AdminProject>(`${PROJECTS}/${id}`, { version, content });
}

export function publishProject({ id, version }: { id: string; version: number }) {
  return post<AdminProject>(`${PROJECTS}/${id}/publish`, { version });
}

export function unpublishProject(id: string): Promise<AdminProject> {
  return post<AdminProject>(`${PROJECTS}/${id}/unpublish`);
}

export function discardProjectChanges(id: string): Promise<AdminProject> {
  return post<AdminProject>(`${PROJECTS}/${id}/discard`);
}

export function deleteProject(id: string): Promise<void> {
  return requestJson<void>(`${PROJECTS}/${id}`, { method: "DELETE" });
}

export function reorderProjects(ids: string[]): Promise<void> {
  return put<void>(`${PROJECTS}/order`, { ids });
}

// Posts (Phase 6b): the same requests as projects, without an order.

export function createPost(content: PostDraftContent): Promise<AdminPost> {
  return post<AdminPost>(POSTS, { content });
}

export function savePost({
  id,
  version,
  content,
}: SaveInput<PostDraftContent>): Promise<AdminPost> {
  return put<AdminPost>(`${POSTS}/${id}`, { version, content });
}

export function publishPost({ id, version }: { id: string; version: number }) {
  return post<AdminPost>(`${POSTS}/${id}/publish`, { version });
}

export function unpublishPost(id: string): Promise<AdminPost> {
  return post<AdminPost>(`${POSTS}/${id}/unpublish`);
}

export function discardPostChanges(id: string): Promise<AdminPost> {
  return post<AdminPost>(`${POSTS}/${id}/discard`);
}

export function deletePost(id: string): Promise<void> {
  return requestJson<void>(`${POSTS}/${id}`, { method: "DELETE" });
}

// Contact messages (Phase 7c).

export function markMessage(id: string, isRead: boolean): Promise<void> {
  return put<void>(`${MESSAGES}/${id}`, { isRead });
}

export function deleteMessage(id: string): Promise<void> {
  return requestJson<void>(`${MESSAGES}/${id}`, { method: "DELETE" });
}

// The profile (Phase 7e): saved is live, there is no publish step.
type SaveProfileInput = { version: number; content: AdminProfileContent };

export function saveProfile(input: SaveProfileInput): Promise<AdminProfile> {
  return put<AdminProfile>("/api/v1/admin/profile", input);
}

/** Uploads one picture or PDF. The body is the file itself, not a form. */
export function uploadFile(file: File): Promise<MediaItem> {
  return requestJson<MediaItem>(`${MEDIA}?name=${encodeURIComponent(file.name)}`, {
    method: "POST",
    headers: { "Content-Type": file.type },
    body: file,
  });
}

/**
 * Asks the site to drop its cached projects, posts or profile after a change it shows
 * (src/app/admin/site-content/route.ts). The site's own address, not the API's.
 */
export function refreshSiteContent(kind: ContentKind): Promise<void> {
  return post<void>("/admin/site-content", { kind });
}
