"use client";

import { useTranslations } from "next-intl";
import { useId, useState, type FormEvent, type KeyboardEvent } from "react";

import { POST_LIMITS } from "../types";
import styles from "./LinkForm.module.css";

type LinkFormProps = {
  // The address of the link being changed; "" for a new link.
  initialHref: string;
  onApply: (href: string) => boolean;
  onRemove: () => void;
  onClose: () => void;
};

// The small form under the toolbar where a link's address is written.
// An address that is not allowed (javascript:…, "www.example.com") is refused
// with a message; the form stays open so it can be corrected.
export function LinkForm({ initialHref, onApply, onRemove, onClose }: LinkFormProps) {
  const t = useTranslations("admin.editor.link");
  const id = useId();
  const [href, setHref] = useState(initialHref);
  const [isInvalid, setIsInvalid] = useState(false);

  // A <form> inside the post form would be invalid HTML: a <div> with Enter handled here.
  function submit(event: FormEvent | KeyboardEvent) {
    event.preventDefault();
    if (onApply(href)) onClose();
    else setIsInvalid(true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") submit(event);
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  return (
    <div className={styles.form} role="group" aria-labelledby={`${id}-label`}>
      <label id={`${id}-label`} htmlFor={id} className={styles.label}>
        {t("address")}
      </label>
      <input
        id={id}
        className={styles.input}
        value={href}
        type="text"
        inputMode="url"
        maxLength={POST_LIMITS.link}
        placeholder="https://"
        // Opened on purpose by a click on "Bağlantı": typing can start at once.
        autoFocus
        aria-invalid={isInvalid ? true : undefined}
        aria-describedby={`${id}-hint`}
        onChange={(event) => {
          setHref(event.target.value);
          setIsInvalid(false);
        }}
        onKeyDown={handleKeyDown}
      />
      <p id={`${id}-hint`} className={isInvalid ? styles.error : styles.hint}>
        {isInvalid ? t("invalid") : t("hint")}
      </p>
      <div className={styles.buttons}>
        <button type="button" className={styles.primary} onClick={submit}>
          {t("apply")}
        </button>
        {initialHref && (
          <button
            type="button"
            className={styles.secondary}
            onClick={() => {
              onRemove();
              onClose();
            }}
          >
            {t("remove")}
          </button>
        )}
        <button type="button" className={styles.secondary} onClick={onClose}>
          {t("cancel")}
        </button>
      </div>
    </div>
  );
}
