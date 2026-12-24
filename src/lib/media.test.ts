import { describe, expect, it } from "vitest";

import { getDocumentUrl, getImageSrcSet, getImageUrl } from "./media";

describe("media addresses", () => {
  it("offers both sizes of a large picture", () => {
    const image = { id: "a1", width: 1600, height: 900 };

    expect(getImageUrl(image)).toBe("/api/v1/media/a1.webp");
    expect(getImageSrcSet(image)).toBe(
      "/api/v1/media/a1-800.webp 800w, /api/v1/media/a1.webp 1600w",
    );
  });

  it("offers one size when the picture is already small", () => {
    expect(getImageSrcSet({ id: "a1", width: 640, height: 480 })).toBeUndefined();
  });

  it("knows the address of a document", () => {
    expect(getDocumentUrl("cv")).toBe("/api/v1/media/cv.pdf");
  });
});
