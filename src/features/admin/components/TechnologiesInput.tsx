"use client";

import { useTranslations } from "next-intl";
import { useId, useState, type KeyboardEvent } from "react";

import { PROJECT_LIMITS } from "../types";
import styles from "./TechnologiesInput.module.css";

type TechnologiesInputProps = {
  value: string[];
  onChange: (technologies: string[]) => void;
  error?: string;
};

function hasTechnology(list: string[], name: string): boolean {
  const lowerName = name.toLocaleLowerCase("tr");
  return list.some((item) => item.toLocaleLowerCase("tr") === lowerName);
}

// Technologies as tags: type a name, press Enter or a comma to add it.
// Empty names and names already in the list (any letter case) are not added; at most 20.
export function TechnologiesInput({ value, onChange, error }: TechnologiesInputProps) {
  const t = useTranslations("admin.form");
  const inputId = useId();
  const [text, setText] = useState("");
  const isFull = value.length >= PROJECT_LIMITS.technologies;

  function add() {
    const name = text.trim();
    setText("");
    if (!name || isFull || hasTechnology(value, name)) return;
    onChange([...value, name]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter" && event.key !== ",") return;
    event.preventDefault();
    add();
  }

  return (
    <div className={styles.field}>
      <label htmlFor={inputId} className={styles.label}>
        {t("technologies")}
      </label>
      {value.length > 0 && (
        <ul className={styles.tags}>
          {value.map((name) => (
            <li key={name} className={styles.tag}>
              {name}
              <button
                type="button"
                className={styles.remove}
                aria-label={t("removeTechnology", { name })}
                onClick={() => onChange(value.filter((item) => item !== name))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        id={inputId}
        className={styles.input}
        value={text}
        maxLength={PROJECT_LIMITS.technology}
        disabled={isFull}
        aria-describedby={`${inputId}-hint`}
        aria-invalid={error ? true : undefined}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={add}
      />
      <p id={`${inputId}-hint`} className={styles.hint}>
        {isFull ? t("technologiesFull") : t("technologiesHint")}
      </p>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
