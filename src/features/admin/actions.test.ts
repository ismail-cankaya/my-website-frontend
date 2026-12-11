import { describe, expect, it } from "vitest";

import { getAvailableActions } from "./actions";

describe("getAvailableActions", () => {
  it("offers neither discard nor unpublish for a draft that was never published", () => {
    expect(getAvailableActions({ status: "draft", hasUnpublishedChanges: true }, true)).toEqual({
      canDiscard: false,
      canUnpublish: false,
    });
  });

  it("offers only unpublish when a published project has no changes", () => {
    expect(
      getAvailableActions({ status: "published", hasUnpublishedChanges: false }, false),
    ).toEqual({ canDiscard: false, canUnpublish: true });
  });

  it("offers discard when the form has unsaved changes", () => {
    expect(
      getAvailableActions({ status: "published", hasUnpublishedChanges: false }, true).canDiscard,
    ).toBe(true);
  });

  it("offers discard but not unpublish for a project taken down with changes", () => {
    expect(
      getAvailableActions({ status: "unpublished", hasUnpublishedChanges: true }, false),
    ).toEqual({ canDiscard: true, canUnpublish: false });
  });
});
