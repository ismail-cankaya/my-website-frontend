"use client";

import { useId, useState, type KeyboardEvent } from "react";

import styles from "./TagListInput.module.css";

type TagListInputProps = {
  label: string;
  value: string[];
  onChange: (items: string[]) => void;
  // How many items fit, and how long one may be (the API's limits).
  max: number;
  maxLength: number;
  // Already translated: the hint, the hint once the list is full, the remove button's name.
  hint: string;
  fullHint: string;
  removeLabel: (name: string) => string;
  error?: string;
};

function hasItem(list: string[], name: string): boolean {
  const lowerName = name.toLocaleLowerCase("tr");
  return list.some((item) => item.toLocaleLowerCase("tr") === lowerName);
}

// A list of short names as tags (a project's technologies, a post's tags):
// type a name, press Enter or a comma to add it. Empty names and names already
// in the list (any letter case) are not added; at most `max`.
export function TagListInput(props: TagListInputProps) {
  const { label, value, onChange, max, error } = props;
  const inputId = useId();
  const [text, setText] = useState("");
  const isFull = value.length >= max;

  // Pasted text may hold several names: "Go, Python".
  function add() {
    const items = [...value];
    for (const name of text.split(",").map((part) => part.trim())) {
      if (name && items.length < max && !hasItem(items, name)) items.push(name);
    }
    setText("");
    if (items.length > value.length) onChange(items);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter" && event.key !== ",") return;
    event.preventDefault();
    add();
  }

  return (
    <div className={styles.field}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      {/* Always there: leaving the field adds a tag, and the button being clicked must not move away. */}
      <ul className={styles.tags}>
        {value.map((name) => (
          <li key={name} className={styles.tag}>
            {name}
            <button
              type="button"
              className={styles.remove}
              aria-label={props.removeLabel(name)}
              onClick={() => onChange(value.filter((item) => item !== name))}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <input
        id={inputId}
        className={styles.input}
        value={text}
        maxLength={props.maxLength}
        disabled={isFull}
        aria-describedby={`${inputId}-hint`}
        aria-invalid={error ? true : undefined}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={add}
      />
      <p id={`${inputId}-hint`} className={styles.hint}>
        {isFull ? props.fullHint : props.hint}
      </p>
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
