"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { TextField } from "@/components/ui/TextField";

type NumberFieldProps = {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  allowDecimals?: boolean;
  error?: string;
  hint?: string;
};

function toText(value: number | null): string {
  return value === null ? "" : String(value).replace(".", ",");
}

// "42,5" or "42.5" → 42.5; "" → null; anything else → undefined (not a number yet).
function parse(text: string, allowDecimals: boolean): number | null | undefined {
  const trimmed = text.trim().replace(",", ".");
  if (trimmed === "") return null;

  const pattern = allowDecimals ? /^-?\d+(\.\d+)?$/ : /^-?\d+$/;
  return pattern.test(trimmed) ? Number(trimmed) : undefined;
}

// A number box that keeps what is being typed ("42," on the way to "42,5")
// and reports a number (or null when empty) only once the text is a number.
// Accepts the Turkish decimal comma.
export function NumberField({
  label,
  value,
  onChange,
  allowDecimals = false,
  error,
  hint,
}: NumberFieldProps) {
  const t = useTranslations("admin.form");
  const [text, setText] = useState(() => toText(value));
  const [shownValue, setShownValue] = useState(value);

  // The value changed from outside (e.g. changes were discarded): show it.
  if (value !== shownValue) {
    setShownValue(value);
    setText(toText(value));
  }

  const parsed = parse(text, allowDecimals);

  function handleChange(nextText: string) {
    setText(nextText);
    const nextValue = parse(nextText, allowDecimals);
    if (nextValue === undefined) return;

    setShownValue(nextValue);
    onChange(nextValue);
  }

  return (
    <TextField
      label={label}
      inputMode={allowDecimals ? "decimal" : "numeric"}
      value={text}
      onChange={(event) => handleChange(event.target.value)}
      error={parsed === undefined ? t("notANumber") : error}
      hint={hint}
    />
  );
}
