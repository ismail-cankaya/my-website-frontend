import { requestJson } from "@/lib/api-client";

import type { AdminProject, AdminUser, ProjectDraftContent } from "./types";

// Admin requests sent from the browser (Client Components). The address is the
// site's own /api/v1: next.config.ts forwards it to the API, so the browser
// sees one address (same-origin), sends the session cookie and an Origin header.

const AUTH = "/api/v1/auth";
const PROJECTS = "/api/v1/admin/projects";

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

type SaveProjectInput = {
  id: string;
  // The version the form started from: an older one is refused (EDIT_CONFLICT).
  version: number;
  content: ProjectDraftContent;
};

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
