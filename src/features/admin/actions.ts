import type { DraftState } from "./types";

export type AvailableActions = {
  // "Değişiklikleri at": go back to the published version.
  canDiscard: boolean;
  // "Yayından kaldır": take the project off the site.
  canUnpublish: boolean;
};

/**
 * Which of the optional buttons the action bar shows. Save, preview, publish
 * and delete are always there. Discarding needs a published version to go
 * back to, and something to throw away: saved or unsaved changes.
 */
export function getAvailableActions(
  state: Pick<DraftState, "status" | "hasUnpublishedChanges">,
  isDirty: boolean,
): AvailableActions {
  const hasPublishedVersion = state.status !== "draft";

  return {
    canDiscard: hasPublishedVersion && (state.hasUnpublishedChanges || isDirty),
    canUnpublish: state.status === "published",
  };
}
