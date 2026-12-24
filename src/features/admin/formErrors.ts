import { ApiError, type ApiErrorDetail } from "@/lib/api-client";
import { LOCALES, type AppLocale } from "@/lib/i18n/routing";

// Turns an API error into what the form shows: a message under each field,
// a red dot on the language tabs, one message above the form.
// Returns message keys (admin.errors.*), not texts: the component translates.

export type FieldErrorKey = "required" | "slugFormat" | "invalid" | "slugTaken";
export type FormMessageKey = "notReady" | "slugTaken" | "generic";

export type FormErrors = {
  // Path in the form's content → error, e.g. "translations.en.title" → "required".
  fields: Record<string, FieldErrorKey>;
  invalidLocales: Record<AppLocale, boolean>;
  message: FormMessageKey | null;
};

export const EMPTY_FORM_ERRORS: FormErrors = {
  fields: {},
  invalidLocales: { tr: false, en: false },
  message: null,
};

// Fields the form shows as one box. An error deep inside one
// ("translations.tr.body.content.3.content.0.text") or on one item ("tags.2")
// is shown on the whole field ("translations.tr.body", "tags").
const WHOLE_FIELDS = ["body", "tags", "technologies", "items"];

function toWholeField(path: string): string {
  const parts = path.split(".");
  const index = parts.findIndex((part) => WHOLE_FIELDS.includes(part));
  return index === -1 ? path : parts.slice(0, index + 1).join(".");
}

// The API may name a path inside the request body ("content.translations…").
function toFormPath(path: string): string {
  const formPath = path.startsWith("content.") ? path.slice("content.".length) : path;
  return toWholeField(formPath);
}

// "translations.en.title" → "en"; "metrics.0.label.tr" → "tr"; "year" → null.
function localeOf(path: string): AppLocale | null {
  const parts = path.split(".");
  const candidate = parts[0] === "translations" ? parts[1] : parts.at(-1);
  return LOCALES.find((locale) => locale === candidate) ?? null;
}

// The value at "metrics.0.label.en" inside the draft; undefined when the path does not exist.
function valueAt(content: unknown, path: string): unknown {
  let value = content;
  for (const part of path.split(".")) {
    if (typeof value !== "object" || value === null) return undefined;
    value = (value as Record<string, unknown>)[part];
  }
  return value;
}

function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  return Array.isArray(value) && value.length === 0;
}

// What the draft holds decides "required": the API's wording differs by field
// ("Required", "… received null", "Invalid option …" for an unchosen drawing).
function validationKeyFor(content: unknown) {
  return (detail: ApiErrorDetail, path: string): FieldErrorKey => {
    if (content !== undefined && isEmpty(valueAt(content, path))) return "required";
    if (detail.message === "Required" || detail.message.includes("received null")) {
      return "required";
    }
    if (path.endsWith(".slug")) return "slugFormat";
    return "invalid";
  };
}

function collect(
  details: ApiErrorDetail[],
  keyFor: (detail: ApiErrorDetail, path: string) => FieldErrorKey,
) {
  const fields: Record<string, FieldErrorKey> = {};
  const invalidLocales = { tr: false, en: false };

  for (const detail of details) {
    const path = toFormPath(detail.path);
    fields[path] = keyFor(detail, path);

    const locale = localeOf(path);
    if (locale) invalidLocales[locale] = true;
  }

  return { fields, invalidLocales };
}

// `content` is the draft that was sent; without it the API's words decide "required".
export function toFormErrors(error: unknown, content?: unknown): FormErrors {
  if (!(error instanceof ApiError)) return { ...EMPTY_FORM_ERRORS, message: "generic" };

  // The conflict dialog and the session notice show these (useProjectActions).
  if (error.code === "EDIT_CONFLICT" || error.status === 401) return EMPTY_FORM_ERRORS;

  if (error.code === "VALIDATION_ERROR") {
    return { ...collect(error.details, validationKeyFor(content)), message: "notReady" };
  }

  if (error.code === "SLUG_TAKEN") {
    return { ...collect(error.details, () => "slugTaken"), message: "slugTaken" };
  }

  return { ...EMPTY_FORM_ERRORS, message: "generic" };
}

export function fieldError(errors: FormErrors, path: string): FieldErrorKey | undefined {
  return errors.fields[path];
}
