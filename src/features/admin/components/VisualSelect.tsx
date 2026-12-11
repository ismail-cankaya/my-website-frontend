"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { ProductMock } from "@/components/ui/ProductMock";

import { MOCK_VISUALS, type MockVisual } from "../types";
import styles from "./VisualSelect.module.css";

type VisualSelectProps = {
  // Already translated; "Görsel" when not given (a post calls it "Kapak").
  label?: string;
  value: MockVisual | null;
  onChange: (visual: MockVisual | null) => void;
  error?: string;
};

// Picks one of the ready-made drawings (ProductMock) shown in place of a real
// image (a project's visual, a post's cover) until image upload arrives (Phase 7b). A small preview shows the choice.
export function VisualSelect({ label, value, onChange, error }: VisualSelectProps) {
  const t = useTranslations("admin.form");
  const id = useId();

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label ?? t("visual")}
      </label>
      <div className={styles.row}>
        <select
          id={id}
          className={styles.select}
          value={value ?? ""}
          aria-invalid={error ? true : undefined}
          onChange={(event) => onChange((event.target.value || null) as MockVisual | null)}
        >
          <option value="">{t("visualNone")}</option>
          {MOCK_VISUALS.map((visual) => (
            <option key={visual} value={visual}>
              {t(`visuals.${visual}`)}
            </option>
          ))}
        </select>
        <div className={styles.preview}>
          {value ? (
            <ProductMock variant={value} size="small" />
          ) : (
            <span className={styles.empty} aria-hidden="true" />
          )}
        </div>
      </div>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
