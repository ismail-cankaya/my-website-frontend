"use client";

import { useTranslations } from "next-intl";

import { TextField } from "@/components/ui/TextField";

import { PROJECT_LIMITS, type ProjectLinks } from "../types";
import styles from "./ProjectGeneralFields.module.css";

const LINK_NAMES = ["repository", "live", "download"] as const;

type ProjectLinksFieldsProps = {
  links: ProjectLinks;
  onChange: (links: ProjectLinks) => void;
  errorFor?: (path: string) => string | undefined;
};

// Where the project can be seen. All optional; an empty one is not shown on the site.
export function ProjectLinksFields({ links, onChange, errorFor }: ProjectLinksFieldsProps) {
  const t = useTranslations("admin.form");

  return (
    <div className={styles.group}>
      <h3 className={styles.subheading}>{t("links")}</h3>
      <p className={styles.checkboxHint}>{t("linksHint")}</p>
      {LINK_NAMES.map((name) => (
        <TextField
          key={name}
          type="url"
          inputMode="url"
          placeholder="https://"
          label={t(`linkFields.${name}`)}
          value={links[name]}
          maxLength={PROJECT_LIMITS.link}
          error={errorFor?.(`links.${name}`)}
          onChange={(event) => onChange({ ...links, [name]: event.target.value })}
        />
      ))}
    </div>
  );
}
