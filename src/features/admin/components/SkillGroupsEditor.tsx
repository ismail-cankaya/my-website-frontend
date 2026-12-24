"use client";

import { useTranslations } from "next-intl";

import { TextField } from "@/components/ui/TextField";
import { LOCALES } from "@/lib/i18n/routing";

import { emptySkillGroup, moveItem, removeAt, replaceAt } from "../profileForm";
import { PROFILE_LIMITS, type ProfileSkillGroup } from "../types";
import styles from "./MetricsEditor.module.css";
import { TagListInput } from "./TagListInput";

type SkillGroupsEditorProps = {
  groups: ProfileSkillGroup[];
  onChange: (groups: ProfileSkillGroup[]) => void;
  errorFor: (path: string) => string | undefined;
};

// Skills in groups ("Diller: Go, Python"). The names are the same in both languages, the group's title is not.
export function SkillGroupsEditor({ groups, onChange, errorFor }: SkillGroupsEditorProps) {
  const t = useTranslations("admin.profile");
  const tForm = useTranslations("admin.form");

  return (
    <div className={styles.editor}>
      {groups.map((group, index) => (
        <fieldset key={index} className={styles.row}>
          <legend className={styles.legend}>{t("skillGroup", { number: index + 1 })}</legend>
          <div className={styles.labels}>
            {LOCALES.map((locale) => (
              <TextField
                key={locale}
                label={t(`skillTitle.${locale}`)}
                value={group.title[locale]}
                maxLength={PROFILE_LIMITS.skillTitle}
                error={errorFor(`skills.${index}.title.${locale}`)}
                onChange={(event) => {
                  const title = { ...group.title, [locale]: event.target.value };
                  onChange(replaceAt(groups, index, { title }));
                }}
              />
            ))}
          </div>
          <TagListInput
            label={t("skillItems")}
            value={group.items}
            max={PROFILE_LIMITS.skillsInGroup}
            maxLength={PROFILE_LIMITS.skill}
            hint={tForm("technologiesHint")}
            fullHint={t("skillsFull")}
            removeLabel={(name) => tForm("removeTechnology", { name })}
            error={errorFor(`skills.${index}.items`)}
            onChange={(items) => onChange(replaceAt(groups, index, { items }))}
          />
          <div className={styles.rowActions}>
            <button
              type="button"
              className={styles.textButton}
              disabled={index === 0}
              onClick={() => onChange(moveItem(groups, index, -1))}
            >
              {tForm("moveMetricUp")}
            </button>
            <button
              type="button"
              className={styles.textButton}
              disabled={index === groups.length - 1}
              onClick={() => onChange(moveItem(groups, index, 1))}
            >
              {tForm("moveMetricDown")}
            </button>
            <button
              type="button"
              className={`${styles.textButton} ${styles.danger}`}
              onClick={() => onChange(removeAt(groups, index))}
            >
              {t("removeSkillGroup")}
            </button>
          </div>
        </fieldset>
      ))}
      <div>
        <button
          type="button"
          className={styles.addButton}
          disabled={groups.length >= PROFILE_LIMITS.skillGroups}
          onClick={() => onChange([...groups, emptySkillGroup()])}
        >
          {t("addSkillGroup")}
        </button>
      </div>
    </div>
  );
}
