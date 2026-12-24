"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ApiError } from "@/lib/api-client";

import { refreshSiteContent, saveProfile } from "./browserApi";
import { isSameContent } from "./draftForm";
import { EMPTY_FORM_ERRORS, toFormErrors, type FormErrors } from "./formErrors";
import type { AdminProfile } from "./types";

/**
 * The profile form's state. Unlike projects and posts there is no draft:
 * saving puts the profile on the site at once. An error never resets the form.
 */
export function useProfileForm(profile: AdminProfile) {
  const router = useRouter();
  const [content, setContent] = useState(profile.content);
  const [saved, setSaved] = useState(profile);
  const [isSaving, setIsSaving] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [errors, setErrors] = useState<FormErrors>(EMPTY_FORM_ERRORS);
  const [conflict, setConflict] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  function fail(error: unknown) {
    setErrors(toFormErrors(error, content));
    if (!(error instanceof ApiError)) return;
    if (error.code === "EDIT_CONFLICT") setConflict(true);
    if (error.status === 401) setSessionExpired(true);
  }

  async function save() {
    setIsSaving(true);
    setIsDone(false);
    try {
      const next = await saveProfile({ version: saved.version, content });
      setSaved(next);
      setContent(next.content);
      setErrors(EMPTY_FORM_ERRORS);
      setSessionExpired(false);
      setIsDone(true);
      // Saved already; if this fails, the site refreshes itself within the hour.
      await refreshSiteContent("profile").catch(() => undefined);
    } catch (error) {
      fail(error);
    } finally {
      setIsSaving(false);
    }
  }

  function reloadLatest() {
    setConflict(false);
    router.refresh();
  }

  return {
    content,
    setContent,
    isDirty: !isSameContent(content, saved.content),
    isSaving,
    isDone,
    errors,
    conflict,
    closeConflict: () => setConflict(false),
    reloadLatest,
    sessionExpired,
    save,
  };
}
