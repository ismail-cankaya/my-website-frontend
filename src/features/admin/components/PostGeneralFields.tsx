"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { POST_TYPES, type PostDraftContent, type PostType } from "../types";
import styles from "./PostGeneralFields.module.css";
import { VisualSelect } from "./VisualSelect";

type PostGeneralFieldsProps = {
  content: PostDraftContent;
  onChange: (changes: Partial<Pick<PostDraftContent, "type" | "cover">>) => void;
  errorFor?: (path: string) => string | undefined;
};

function toPostType(value: string): PostType {
  return POST_TYPES.find((type) => type === value) ?? "blog";
}

// The "Genel" panel of a post: what is the same in both languages
// (blog post or news, and the cover drawing).
export function PostGeneralFields({ content, onChange, errorFor }: PostGeneralFieldsProps) {
  const t = useTranslations("admin");
  const typeId = useId();
  const typeError = errorFor?.("type");

  return (
    <section className={styles.panel} aria-labelledby="general-heading">
      <h2 id="general-heading" className={styles.heading}>
        {t("form.general")}
      </h2>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor={typeId} className={styles.label}>
            {t("form.type")}
          </label>
          <select
            id={typeId}
            className={styles.select}
            value={content.type}
            aria-invalid={typeError ? true : undefined}
            onChange={(event) => onChange({ type: toPostType(event.target.value) })}
          >
            {POST_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`posts.types.${type}`)}
              </option>
            ))}
          </select>
          {typeError && <p className={styles.error}>{typeError}</p>}
        </div>
        <VisualSelect
          label={t("form.cover")}
          value={content.cover}
          onChange={(cover) => onChange({ cover })}
          error={errorFor?.("cover")}
        />
      </div>
    </section>
  );
}
