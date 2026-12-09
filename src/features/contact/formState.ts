import type { ContactErrors, ContactField } from "./schema";
import { CONTACT_FIELDS } from "./schema";

// What the form shows after a submit. Shared by the Server Action and the form component.

export type ContactFormValues = Record<ContactField, string>;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  // What the visitor typed, so the form can show it again after an error.
  values: ContactFormValues;
  errors: ContactErrors;
};

export const EMPTY_CONTACT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export const INITIAL_CONTACT_STATE: ContactFormState = {
  status: "idle",
  values: EMPTY_CONTACT_VALUES,
  errors: {},
};

// A field people never see (honeypot). Bots fill in every field they find;
// if this one has a value, the message is quietly dropped.
export const HONEYPOT_FIELD = "website";

// FormData values can be missing or files; the form only needs text.
function readText(formData: FormData, name: string): string {
  const value = formData.get(name);

  return typeof value === "string" ? value : "";
}

export function readContactValues(formData: FormData): ContactFormValues {
  const values = { ...EMPTY_CONTACT_VALUES };

  for (const field of CONTACT_FIELDS) {
    values[field] = readText(formData, field);
  }

  return values;
}

export function isLikelySpam(formData: FormData): boolean {
  return readText(formData, HONEYPOT_FIELD).trim() !== "";
}
