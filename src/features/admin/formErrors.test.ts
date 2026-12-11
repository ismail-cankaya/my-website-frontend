import { describe, expect, it } from "vitest";

import { ApiError } from "@/lib/api-client";

import { EMPTY_FORM_ERRORS, fieldError, toFormErrors } from "./formErrors";

function validationError(details: { path: string; message: string }[]): ApiError {
  return new ApiError({ status: 400, code: "VALIDATION_ERROR", message: "", details });
}

describe("toFormErrors", () => {
  it("marks missing fields and their language", () => {
    const errors = toFormErrors(
      validationError([
        { path: "content.translations.en.title", message: "Required" },
        { path: "translations.en.title", message: "Required" },
      ]),
    );

    expect(fieldError(errors, "translations.en.title")).toBe("required");
    expect(errors.invalidLocales).toEqual({ tr: false, en: true });
    expect(errors.message).toBe("notReady");
  });

  it("calls a field required when the draft has nothing there, whatever the API's words", () => {
    const errors = toFormErrors(
      validationError([
        {
          path: "visual",
          message: 'Invalid option: expected one of "dashboard"|"list"|"grid"|"code"|"chart"',
        },
        {
          path: "metrics.0.label.en",
          message: "Too small: expected string to have >=1 characters",
        },
      ]),
      { visual: null, metrics: [{ label: { tr: "Kullanıcı", en: "  " } }] },
    );

    expect(fieldError(errors, "visual")).toBe("required");
    expect(fieldError(errors, "metrics.0.label.en")).toBe("required");
  });

  it("keeps 'invalid' for a value that is there but wrong", () => {
    const errors = toFormErrors(
      validationError([{ path: "visual", message: "Invalid option: expected one of …" }]),
      { visual: "photo" },
    );

    expect(fieldError(errors, "visual")).toBe("invalid");
  });

  it("explains a slug in the wrong form", () => {
    const errors = toFormErrors(
      validationError([
        { path: "translations.tr.slug", message: "Invalid string: must match pattern" },
      ]),
    );

    expect(fieldError(errors, "translations.tr.slug")).toBe("slugFormat");
  });

  it("marks the language of a metric label", () => {
    const errors = toFormErrors(
      validationError([{ path: "metrics.0.label.tr", message: "Required" }]),
    );

    expect(errors.invalidLocales.tr).toBe(true);
    expect(fieldError(errors, "metrics.0.label.tr")).toBe("required");
  });

  it("marks no language for a shared field", () => {
    const errors = toFormErrors(validationError([{ path: "year", message: "Expected number" }]));

    expect(fieldError(errors, "year")).toBe("invalid");
    expect(errors.invalidLocales).toEqual({ tr: false, en: false });
  });

  it("treats an empty year or drawing (null) as missing", () => {
    const errors = toFormErrors(
      validationError([{ path: "year", message: "Invalid input: expected number, received null" }]),
    );

    expect(fieldError(errors, "year")).toBe("required");
  });

  it("shows an error deep inside the body, or on one tag, on the whole field", () => {
    const errors = toFormErrors(
      validationError([
        { path: "translations.tr.body.content.3.content.0.marks.0.attrs.href", message: "Bad" },
        { path: "translations.en.body", message: "Required" },
        { path: "translations.en.tags.1", message: "Too big" },
      ]),
      { translations: { tr: { body: {} }, en: { body: {}, tags: ["a", "b"] } } },
    );

    expect(fieldError(errors, "translations.tr.body")).toBe("invalid");
    expect(fieldError(errors, "translations.en.body")).toBe("required");
    expect(fieldError(errors, "translations.en.tags")).toBe("invalid");
    expect(errors.invalidLocales).toEqual({ tr: true, en: true });
  });

  it("shows an address used by another project", () => {
    const errors = toFormErrors(
      new ApiError({
        status: 409,
        code: "SLUG_TAKEN",
        message: "",
        details: [{ path: "translations.en.slug", message: "Slug taken" }],
      }),
    );

    expect(fieldError(errors, "translations.en.slug")).toBe("slugTaken");
    expect(errors.invalidLocales.en).toBe(true);
    expect(errors.message).toBe("slugTaken");
  });

  it("leaves conflicts and ended sessions to their own dialogs", () => {
    expect(toFormErrors(new ApiError({ status: 409, code: "EDIT_CONFLICT", message: "" }))).toEqual(
      EMPTY_FORM_ERRORS,
    );
    expect(toFormErrors(new ApiError({ status: 401, code: "UNAUTHORIZED", message: "" }))).toEqual(
      EMPTY_FORM_ERRORS,
    );
  });

  it("gives a general message for everything else", () => {
    expect(
      toFormErrors(new ApiError({ status: 0, code: "NETWORK_ERROR", message: "" })).message,
    ).toBe("generic");
    expect(toFormErrors(new Error("boom")).message).toBe("generic");
  });
});
