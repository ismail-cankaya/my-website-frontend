import { describe, expect, it } from "vitest";

import { moveItem, removeAt, replaceAt } from "./profileForm";

describe("profile form lists", () => {
  it("moves an item and stops at the ends", () => {
    expect(moveItem(["a", "b", "c"], 1, -1)).toEqual(["b", "a", "c"]);
    expect(moveItem(["a", "b"], 1, 1)).toEqual(["a", "b"]);
  });

  it("changes and removes one item without touching the given list", () => {
    const items = [{ name: "a" }, { name: "b" }];

    expect(replaceAt(items, 1, { name: "c" })).toEqual([{ name: "a" }, { name: "c" }]);
    expect(removeAt(items, 0)).toEqual([{ name: "b" }]);
    expect(items).toHaveLength(2);
  });
});
