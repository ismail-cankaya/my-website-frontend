"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ApiError } from "@/lib/api-client";

import { isSameContent } from "./draftForm";
import { EMPTY_FORM_ERRORS, toFormErrors, type FormErrors } from "./formErrors";
import type { DraftState } from "./types";

export type ActionName = "save" | "publish" | "unpublish" | "discard" | "remove" | "preview";

// A draft as the admin API returns it: its state and its whole content.
export type DraftItem<Content> = DraftState & { content: Content };

type VersionedRequest = { id: string; version: number };

// The requests one kind of draft (project, post) needs. browserApi.ts has them.
export type DraftApi<Content, Item extends DraftItem<Content>> = {
  save: (input: VersionedRequest & { content: Content }) => Promise<Item>;
  publish: (input: VersionedRequest) => Promise<Item>;
  unpublish: (id: string) => Promise<Item>;
  discard: (id: string) => Promise<Item>;
  remove: (id: string) => Promise<void>;
  // Drops the site's cached content of this kind, so a change it shows appears at once.
  refreshSite: () => Promise<void>;
};

export type DraftPaths = {
  // Where "Sil" goes when it is done.
  list: string;
  preview: (id: string) => string;
};

/**
 * A draft form's state and its actions (save, publish, unpublish, discard,
 * delete, preview), the same for projects and posts.
 * - content: what the form shows; saved: the draft as the API last returned it.
 * - Every request sends saved.version; the API refuses it (EDIT_CONFLICT) if
 *   someone else saved in between (optimistic locking).
 * - An error never resets the form: what was typed stays.
 */
export function useDraftActions<Content extends object, Item extends DraftItem<Content>>(
  item: Item,
  api: DraftApi<Content, Item>,
  paths: DraftPaths,
) {
  const router = useRouter();
  const [content, setContent] = useState<Content>(item.content);
  const [saved, setSaved] = useState<Item>(item);
  const [pending, setPending] = useState<ActionName | null>(null);
  const [lastDone, setLastDone] = useState<ActionName | null>(null);
  const [errors, setErrors] = useState<FormErrors>(EMPTY_FORM_ERRORS);
  const [conflict, setConflict] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  const isDirty = !isSameContent(content, saved.content);
  const { id } = item;

  function succeed(next: Item, action: ActionName) {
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

  // After publish, unpublish and delete: the change is already saved. If the site's
  // cache cannot be dropped now, the site refreshes itself within the hour
  // (cacheLife "hours" in features/*/api.ts), so it is not an error for the form.
  async function refreshSite() {
    try {
      await api.refreshSite();
    } catch {
      // Nothing to show: see above.
    }
  }

  // Saves the form if it has changes; returns the draft the next request builds on.
  async function saveIfDirty(): Promise<Item> {
    if (!isDirty) return saved;

    const next = await api.save({ id, version: saved.version, content });
    setSaved(next);
    return next;
  }

  function save() {
    return run("save", async () => {
      const next = await api.save({ id, version: saved.version, content });
      succeed(next, "save");
      return next;
    });
  }

  function publish() {
    return run("publish", async () => {
      const base = await saveIfDirty();
      const next = await api.publish({ id, version: base.version });
      await refreshSite();
      succeed(next, "publish");
    });
  }

  function unpublish() {
    return run("unpublish", async () => {
      const next = await api.unpublish(id);
      await refreshSite();
      succeed(next, "unpublish");
    });
  }

  // The API puts the draft back to the published version; the form follows.
  function discard() {
    return run("discard", async () => {
      const next = await api.discard(id);
      setContent(next.content);
      succeed(next, "discard");
    });
  }

  function remove() {
    return run("remove", async () => {
      await api.remove(id);
      await refreshSite();
      router.push(paths.list);
    });
  }

  // The tab is opened during the click: a tab opened later (after the save)
  // would be stopped by the browser's popup blocker.
  async function preview() {
    const tab = window.open("", "_blank");
    const previewPath = paths.preview(id);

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
      tab.location.href = previewPath;
    } else {
      window.open(previewPath, "_blank", "noopener");
    }
  }

  // "Güncel hâli yükle": the page reads the draft again; its new version
  // (key={item.version}) builds the form from scratch.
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

export type DraftActions<Content extends object, Item extends DraftItem<Content>> = ReturnType<
  typeof useDraftActions<Content, Item>
>;
