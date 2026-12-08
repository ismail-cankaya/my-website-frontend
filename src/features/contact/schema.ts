import { z } from "zod";

// The rules of the contact form, written once. The Server Action checks every
// message with them; the error messages are translation keys (messages/*.json "contact.errors").

export const CONTACT_FIELDS = ["name", "email", "subject", "message"] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];

export const CONTACT_ERROR_KEYS = [
  "nameRequired",
  "emailInvalid",
  "subjectRequired",
  "messageTooShort",
  "tooLong",
  "invalid",
] as const;

export type ContactErrorKey = (typeof CONTACT_ERROR_KEYS)[number];

export const MESSAGE_MIN_LENGTH = 20;

export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "nameRequired" }).max(100, { error: "tooLong" }),
  // Spaces around an address are removed first, then the address itself is checked.
  email: z
    .string()
    .trim()
    .max(200, { error: "tooLong" })
    .pipe(z.email({ error: "emailInvalid" })),
  subject: z.string().trim().min(2, { error: "subjectRequired" }).max(150, { error: "tooLong" }),
  message: z
    .string()
    .trim()
    .min(MESSAGE_MIN_LENGTH, { error: "messageTooShort" })
    .max(5000, { error: "tooLong" }),
});

// The type comes from the schema, so rules and type can never disagree.
export type ContactMessage = z.infer<typeof contactSchema>;

export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>;

export type ContactValidation =
  { success: true; data: ContactMessage } | { success: false; errors: ContactErrors };

function toErrorKey(message: string | undefined): ContactErrorKey {
  return CONTACT_ERROR_KEYS.find((key) => key === message) ?? "invalid";
}

// Checks the form values. On failure: the first problem of every wrong field.
export function validateContactForm(values: Record<ContactField, string>): ContactValidation {
  const result = contactSchema.safeParse(values);

  if (result.success) return { success: true, data: result.data };

  const { fieldErrors } = z.flattenError(result.error);
  const errors: ContactErrors = {};

  for (const field of CONTACT_FIELDS) {
    const messages = fieldErrors[field];
    if (messages) errors[field] = toErrorKey(messages[0]);
  }

  return { success: false, errors };
}
