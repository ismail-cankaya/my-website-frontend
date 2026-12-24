"use server";

import { deliverContactMessage } from "./deliver";
import {
  EMPTY_CONTACT_VALUES,
  isLikelySpam,
  readContactValues,
  readLocale,
  type ContactFormState,
} from "./formState";
import { validateContactForm } from "./schema";

const SUCCESS_STATE: ContactFormState = {
  status: "success",
  values: EMPTY_CONTACT_VALUES,
  errors: {},
};

// Server Action: runs on the server when the contact form is submitted.
// Works without JavaScript too (a normal form POST). The browser never decides
// whether a message is valid; the server always checks it again.
export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // A bot gets the same answer as a person, so it cannot learn about the trap.
  if (isLikelySpam(formData)) return SUCCESS_STATE;

  const values = readContactValues(formData);
  const validation = validateContactForm(values);

  if (!validation.success) {
    return { status: "error", values, errors: validation.errors };
  }

  const result = await deliverContactMessage(validation.data, readLocale(formData));

  // What was typed stays in the form, so the visitor can try again.
  return result === "sent" ? SUCCESS_STATE : { status: result, values, errors: {} };
}
