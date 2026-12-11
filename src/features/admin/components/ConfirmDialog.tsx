"use client";

import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, type SyntheticEvent } from "react";

import { Button } from "@/components/ui/Button";

import styles from "./ConfirmDialog.module.css";

export type ConfirmDialogProps = {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel?: string;
  // "danger": the confirm button is red (delete, discard, leave without saving).
  tone: "danger" | "default";
  onConfirm: () => void;
  onCancel: () => void;
};

// "Are you sure?" with the browser's own <dialog>: showModal() keeps the
// keyboard inside the dialog, dims the page and closes on Esc.
// The focus starts on the safe choice (cancel), so Enter never deletes by accident.
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel,
  tone,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const t = useTranslations("admin.dialogs");
  const dialog = useRef<HTMLDialogElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;

    if (open && !element.open) {
      element.showModal();
      cancelButton.current?.focus();
    }
    if (!open && element.open) element.close();
  }, [open]);

  // Esc: the browser fires "cancel". The parent decides whether to close (open prop).
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    onCancel();
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onCancel={handleCancel}
    >
      {open && (
        <div className={styles.content}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <p id={bodyId} className={styles.body}>
            {body}
          </p>
          <div className={styles.buttons}>
            <Button ref={cancelButton} variant="ghost" size="small" onClick={onCancel}>
              {cancelLabel ?? t("cancel")}
            </Button>
            <Button
              size="small"
              className={tone === "danger" ? styles.danger : undefined}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
}
