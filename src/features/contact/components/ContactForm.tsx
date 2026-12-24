"use client";

import { useLocale, useTranslations } from "next-intl";
import { useActionState } from "react";

import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Link } from "@/lib/i18n/navigation";

import { submitContactForm } from "../actions";
import { HONEYPOT_FIELD, INITIAL_CONTACT_STATE, LOCALE_FIELD } from "../formState";
import type { ContactField } from "../schema";
import styles from "./ContactForm.module.css";

// The contact form. useActionState sends the form to the Server Action and keeps
// its answer (state) and whether it is still working (isPending).
// Without JavaScript the same form is sent as a normal POST and still works.
export function ContactForm() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [state, formAction, isPending] = useActionState(submitContactForm, INITIAL_CONTACT_STATE);

  // After a send, React empties the form. defaultValue puts back what was typed
  // when the server found an error; after a success the values are empty.
  function fieldProps(field: ContactField) {
    const errorKey = state.errors[field];

    return {
      name: field,
      defaultValue: state.values[field],
      error: errorKey ? t(`errors.${errorKey}`) : undefined,
    };
  }

  return (
    <form action={formAction} noValidate aria-label={t("form.label")} className={styles.form}>
      <div className={styles.row}>
        <TextField label={t("form.name")} autoComplete="name" required {...fieldProps("name")} />
        <TextField
          label={t("form.email")}
          type="email"
          autoComplete="email"
          required
          {...fieldProps("email")}
        />
      </div>
      <TextField label={t("form.subject")} required {...fieldProps("subject")} />
      <TextField
        multiline
        label={t("form.message")}
        hint={t("form.messageHint")}
        rows={6}
        required
        {...fieldProps("message")}
      />

      <input type="hidden" name={LOCALE_FIELD} value={locale} />

      {/* Honeypot: hidden from people and screen readers, filled in by bots */}
      <div className={styles.honeypot} aria-hidden="true">
        <label>
          {t("form.honeypot")}
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.footer}>
        <Button type="submit" disabled={isPending}>
          {isPending ? t("form.pending") : t("form.submit")}
        </Button>
        {/* A live region: screen readers announce the result without moving focus */}
        <p role="status" className={styles.status} data-status={state.status}>
          {state.status === "success" && t("form.success")}
          {state.status === "error" && t("form.error")}
          {state.status === "tooMany" && t("form.tooMany")}
          {state.status === "failed" && t("form.failed")}
        </p>
      </div>
      <p className="small muted">
        {t.rich("form.privacy", {
          link: (text) => (
            <Link href="/privacy" className={styles.privacyLink}>
              {text}
            </Link>
          ),
        })}
      </p>
    </form>
  );
}
