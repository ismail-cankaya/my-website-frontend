"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { PROJECT_LIMITS, type ProjectDraftContent } from "../types";
import { ImageField } from "./ImageField";
import { MetricsEditor } from "./MetricsEditor";
import { NumberField } from "./NumberField";
import styles from "./ProjectGeneralFields.module.css";
import { ProjectLinksFields } from "./ProjectLinksFields";
import { TagListInput } from "./TagListInput";
import { VisualSelect } from "./VisualSelect";

type ProjectGeneralFieldsProps = {
  content: ProjectDraftContent;
  onChange: (changes: Partial<ProjectDraftContent>) => void;
  errorFor?: (path: string) => string | undefined;
};

// The "Genel" panel: what is the same in both languages
// (year, picture, technologies, featured, links, metrics).
export function ProjectGeneralFields({ content, onChange, errorFor }: ProjectGeneralFieldsProps) {
  const t = useTranslations("admin.form");
  const featuredHintId = useId();

  return (
    <section className={styles.panel} aria-labelledby="general-heading">
      <h2 id="general-heading" className={styles.heading}>
        {t("general")}
      </h2>
      <div className={styles.grid}>
        <NumberField
          label={t("year")}
          value={content.year}
          onChange={(year) => onChange({ year })}
          error={errorFor?.("year")}
        />
        <VisualSelect
          value={content.visual}
          onChange={(visual) => onChange({ visual })}
          error={errorFor?.("visual")}
        />
      </div>
      <ImageField
        label={t("image")}
        hint={t("imageHint")}
        value={content.image}
        onChange={(image) => onChange({ image })}
      />
      <TagListInput
        label={t("technologies")}
        value={content.technologies}
        max={PROJECT_LIMITS.technologies}
        maxLength={PROJECT_LIMITS.technology}
        hint={t("technologiesHint")}
        fullHint={t("technologiesFull")}
        removeLabel={(name) => t("removeTechnology", { name })}
        onChange={(technologies) => onChange({ technologies })}
        error={errorFor?.("technologies")}
      />
      <div className={styles.checkbox}>
        <input
          id={`${featuredHintId}-input`}
          type="checkbox"
          checked={content.isFeatured}
          aria-describedby={featuredHintId}
          onChange={(event) => onChange({ isFeatured: event.target.checked })}
        />
        <div>
          <label htmlFor={`${featuredHintId}-input`}>{t("featured")}</label>
          <p id={featuredHintId} className={styles.checkboxHint}>
            {t("featuredHint")}
          </p>
        </div>
      </div>
      <ProjectLinksFields
        links={content.links}
        onChange={(links) => onChange({ links })}
        errorFor={errorFor}
      />
      <div className={styles.metrics}>
        <h3 className={styles.subheading}>{t("metrics")}</h3>
        <MetricsEditor
          metrics={content.metrics}
          onChange={(metrics) => onChange({ metrics })}
          errorFor={errorFor}
        />
      </div>
    </section>
  );
}
