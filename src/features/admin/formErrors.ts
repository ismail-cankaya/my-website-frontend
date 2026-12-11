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

// The API may name a path inside the request body ("content.translations…").
function toFormPath(path: string): string {
  return path.startsWith("content.") ? path.slice("content.".length) : path;
}

// "translations.en.title" → "en"; "metrics.0.label.tr" → "tr"; "year" → null.
function localeOf(path: string): AppLocale | null {
  const parts = path.split(".");
  const candidate = parts[0] === "translations" ? parts[1] : parts.at(-1);
  return LOCALES.find((locale) => locale === candidate) ?? null;
}

function validationKey(detail: ApiErrorDetail, path: string): FieldErrorKey {
  // An empty text says "Required"; an empty year or drawing (null) says "… received null".
  if (detail.message === "Required" || detail.message.includes("received null")) return "required";
  if (path.endsWith(".slug")) return "slugFormat";
  return "invalid";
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

export function toFormErrors(error: unknown): FormErrors {
  if (!(error instanceof ApiError)) return { ...EMPTY_FORM_ERRORS, message: "generic" };

  // The conflict dialog and the session notice show these (useProjectActions).
  if (error.code === "EDIT_CONFLICT" || error.status === 401) return EMPTY_FORM_ERRORS;

  if (error.code === "VALIDATION_ERROR") {
    return { ...collect(error.details, validationKey), message: "notReady" };
  }

  if (error.code === "SLUG_TAKEN") {
    return { ...collect(error.details, () => "slugTaken"), message: "slugTaken" };
  }

  return { ...EMPTY_FORM_ERRORS, message: "generic" };
}

export function fieldError(errors: FormErrors, path: string): FieldErrorKey | undefined {
  return errors.fields[path];
}
