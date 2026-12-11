"use client";

import {
  deleteProject,
  discardProjectChanges,
  publishProject,
  refreshSiteContent,
  saveProject,
  unpublishProject,
} from "./browserApi";
import type { AdminProject, ProjectDraftContent } from "./types";
import { useDraftActions, type DraftApi, type DraftPaths } from "./useDraftActions";

export const PROJECTS_PATH = "/admin/projects";

export function getPreviewPath(id: string): string {
  return `/tr/preview/projects/${id}`;
}

const PROJECT_API: DraftApi<ProjectDraftContent, AdminProject> = {
  save: saveProject,
  publish: publishProject,
  unpublish: unpublishProject,
  discard: discardProjectChanges,
  remove: deleteProject,
  refreshSite: () => refreshSiteContent("projects"),
};

const PROJECT_PATHS: DraftPaths = { list: PROJECTS_PATH, preview: getPreviewPath };

/** The project form's state and actions: useDraftActions with the project requests. */
export function useProjectActions(project: AdminProject) {
  return useDraftActions(project, PROJECT_API, PROJECT_PATHS);
}
