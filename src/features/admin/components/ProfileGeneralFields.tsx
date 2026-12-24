"use client";

import { useTranslations } from "next-intl";

import { TextField } from "@/components/ui/TextField";

import { PROFILE_LIMITS, type AdminProfileContent } from "../types";
import { ImageField } from "./ImageField";
import styles from "./ProjectGeneralFields.module.css";
import { SkillGroupsEditor } from "./SkillGroupsEditor";
import { TimelineEditor } from "./TimelineEditor";

const ACCOUNTS = ["github", "linkedin", "x"] as const;

type ProfileGeneralFieldsProps = {
  content: AdminProfileContent;
  onChange: (changes: Partial<AdminProfileContent>) => void;
  errorFor: (path: string) => string | undefined;
};

// What is the same in both languages, or holds both side by side:
// photo, e-mail, accounts, skills and the timeline.
export function ProfileGeneralFields({ content, onChange, errorFor }: ProfileGeneralFieldsProps) {
  const t = useTranslations("admin.profile");
  const { links } = content;

  return (
    <>
      <section className={styles.panel} aria-labelledby="profile-general">
        <h2 id="profile-general" className={styles.heading}>
          {t("general")}
        </h2>
        <ImageField
          label={t("photo")}
          value={content.photo}
          onChange={(photo) => onChange({ photo })}
        />
        <TextField
          type="email"
          label={t("email")}
          hint={t("emailHint")}
          value={content.email}
          maxLength={PROFILE_LIMITS.email}
          error={errorFor("email")}
          onChange={(event) => onChange({ email: event.target.value })}
        />
        {ACCOUNTS.map((name) => (
          <TextField
            key={name}
            type="url"
            inputMode="url"
            placeholder="https://"
            label={t(`accounts.${name}`)}
            value={links[name]}
            maxLength={PROFILE_LIMITS.link}
            error={errorFor(`links.${name}`)}
            onChange={(event) => onChange({ links: { ...links, [name]: event.target.value } })}
          />
        ))}
      </section>
      <section className={styles.panel} aria-labelledby="profile-skills">
        <h2 id="profile-skills" className={styles.heading}>
          {t("skills")}
        </h2>
        <SkillGroupsEditor
          groups={content.skills}
          onChange={(skills) => onChange({ skills })}
          errorFor={errorFor}
        />
      </section>
      <section className={styles.panel} aria-labelledby="profile-timeline">
        <h2 id="profile-timeline" className={styles.heading}>
          {t("timeline")}
        </h2>
        <TimelineEditor
          entries={content.timeline}
          onChange={(timeline) => onChange({ timeline })}
          errorFor={errorFor}
        />
      </section>
    </>
  );
}
