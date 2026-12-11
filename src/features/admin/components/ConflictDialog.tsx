"use client";

import { useTranslations } from "next-intl";

import { ConfirmDialog } from "./ConfirmDialog";

type ConflictDialogProps = {
  open: boolean;
  onReload: () => void;
  onClose: () => void;
};

// Someone else saved this project after it was opened here (EDIT_CONFLICT).
// "Güncel hâli yükle" reads their version (this form's unsaved work is lost);
// "Kapat" keeps the form as it is, e.g. to copy a text before reloading.
export function ConflictDialog({ open, onReload, onClose }: ConflictDialogProps) {
  const t = useTranslations("admin.dialogs");

  return (
    <ConfirmDialog
      open={open}
      title={t("conflict.title")}
      body={t("conflict.body")}
      confirmLabel={t("conflict.reload")}
      cancelLabel={t("conflict.close")}
      tone="default"
      onConfirm={onReload}
      onCancel={onClose}
    />
  );
}
