"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ApiError } from "@/lib/api-client";

import {
  deleteProject,
  discardProjectChanges,
  publishProject,
  saveProject,
  unpublishProject,
} from "./browserApi";
import { EMPTY_FORM_ERRORS, toFormErrors, type FormErrors } from "./formErrors";
import { isSameContent } from "./projectForm";
import type { AdminProject, ProjectDraftContent } from "./types";

export type ActionName = "save" | "publish" | "unpublish" | "discard" | "remove" | "preview";

export const PROJECTS_PATH = "/admin/projects";

export function getPreviewPath(id: string): string {
  return `/tr/preview/projects/${id}`;
}

/**
 * The project form's state and its actions (save, publish, unpublish,
 * discard, delete, preview).
 * - content: what the form shows; saved: the draft as the API last returned it.
 * - Every request sends saved.version; the API refuses it (EDIT_CONFLICT) if
 *   someone else saved in between (optimistic locking).
 * - An error never resets the form: what was typed stays.
 */
export function useProjectActions(project: AdminProject) {
  const router = useRouter();
  const [content, setContent] = useState<ProjectDraftContent>(project.content);
  const [saved, setSaved] = useState<AdminProject>(project);
  const [pending, setPending] = useState<ActionName | null>(null);
  const [lastDone, setLastDone] = useState<ActionName | null>(null);
  const [errors, setErrors] = useState<FormErrors>(EMPTY_FORM_ERRORS);
  const [conflict, setConflict] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  const isDirty = !isSameContent(content, saved.content);
  const { id } = project;

  function succeed(next: AdminProject, action: ActionName) {
    setSaved(next);
    setErrors(EMPTY_FORM_ERRORS);
    setSessionExpired(false);
    setLastDone(action);
  }

  function fail(error: unknown) {
    setErrors(toFormErrors(error, content));
    if (error instanceof ApiError && error.code === "EDIT_CONFLICT") setConflict(true);
    if (error instanceof ApiError && error.status === 401) setSessionExpired(true);
  }

  // Runs one action; only one at a time. Returns null when it failed.
  async function run<T>(action: ActionName, task: () => Promise<T>): Promise<T | null> {
    setPending(action);
    setLastDone(null);
    try {
      return await task();
    } catch (error) {
      fail(error);
      return null;
    } finally {
      setPending(null);
    }
  }

  // Saves the form if it has changes; returns the draft the next request builds on.
  async function saveIfDirty(): Promise<AdminProject> {
    if (!isDirty) return saved;

    const next = await saveProject({ id, version: saved.version, content });
    setSaved(next);
    return next;
  }

  function save() {
    return run("save", async () => {
      const next = await saveProject({ id, version: saved.version, content });
      succeed(next, "save");
      return next;
    });
  }

  function publish() {
    return run("publish", async () => {
      const base = await saveIfDirty();
      succeed(await publishProject({ id, version: base.version }), "publish");
    });
  }

  function unpublish() {
    return run("unpublish", async () => {
      succeed(await unpublishProject(id), "unpublish");
    });
  }

  // The API puts the draft back to the published version; the form follows.
  function discard() {
    return run("discard", async () => {
      const next = await discardProjectChanges(id);
      setContent(next.content);
      succeed(next, "discard");
    });
  }

  function remove() {
    return run("remove", async () => {
      await deleteProject(id);
      router.push(PROJECTS_PATH);
    });
  }

  // The tab is opened during the click: a tab opened later (after the save)
  // would be stopped by the browser's popup blocker.
  async function preview() {
    const tab = window.open("", "_blank");

    const result = await run("preview", async () => {
      const base = await saveIfDirty();
      if (base !== saved) succeed(base, "save");
      return base;
    });

    if (!result) {
      tab?.close();
      return;
    }
    if (tab) {
      tab.opener = null;
      tab.location.href = getPreviewPath(id);
    } else {
      window.open(getPreviewPath(id), "_blank", "noopener");
    }
  }

  // "Güncel hâli yükle": the page reads the draft again; its new version
  // (key={project.version}) builds the form from scratch.
  function reloadLatest() {
    setConflict(false);
    router.refresh();
  }

  return {
    content,
    setContent,
    saved,
    isDirty,
    pending,
    lastDone,
    errors,
    conflict,
    closeConflict: () => setConflict(false),
    reloadLatest,
    sessionExpired,
    save,
    publish,
    unpublish,
    discard,
    remove,
    preview,
  };
}
