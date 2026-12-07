import { describe, expect, it } from "vitest";

import { DEFAULT_LOCALE, LOCALES, isAppLocale } from "./routing";

describe("i18n routing", () => {
  it("supports Turkish and English, Turkish first", () => {
    expect(LOCALES).toEqual(["tr", "en"]);
    expect(DEFAULT_LOCALE).toBe("tr");
  });

  it.each(["tr", "en"])("accepts %s", (value) => {
    expect(isAppLocale(value)).toBe(true);
  });

  it.each(["de", "TR", "", undefined])("rejects %s", (value) => {
    expect(isAppLocale(value)).toBe(false);
  });
});
