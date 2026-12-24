"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { formatDate } from "@/lib/format/formatDate";

import { POST_TYPES, type PostDraftContent, type PostType } from "../types";
import { ImageField } from "./ImageField";
import styles from "./PostGeneralFields.module.css";
import { VisualSelect } from "./VisualSelect";

type PostGeneralFieldsProps = {
  content: PostDraftContent;
  // "2026-12-04", or null if the post has never been published. Set by the API, not the form.
  publishedAt: string | null;
  onChange: (changes: Partial<Pick<PostDraftContent, "type" | "cover" | "image">>) => void;
  errorFor?: (path: string) => string | undefined;
};

function toPostType(value: string): PostType {
  return POST_TYPES.find((type) => type === value) ?? "blog";
}

// The "Genel" panel of a post: what is the same in both languages
// (blog post or news, the cover) and, read only, the publication date.
export function PostGeneralFields({
  content,
  publishedAt,
  onChange,
  errorFor,
}: PostGeneralFieldsProps) {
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
      <ImageField
        label={t("form.coverImage")}
        hint={t("form.imageHint")}
        value={content.image}
        onChange={(image) => onChange({ image })}
      />
      <dl className={styles.facts}>
        <dt className={styles.label}>{t("form.publishedAt")}</dt>
        <dd className={styles.fact}>
          {publishedAt ? (
            <time dateTime={publishedAt}>{formatDate(publishedAt, "tr")}</time>
          ) : (
            t("form.notPublishedYet")
          )}
        </dd>
      </dl>
    </section>
  );
}
