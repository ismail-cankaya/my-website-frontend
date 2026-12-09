import { useId, type ComponentProps } from "react";

import styles from "./TextField.module.css";

type InputProps = Omit<ComponentProps<"input">, "id">;
type TextAreaProps = Omit<ComponentProps<"textarea">, "id">;

type TextFieldProps = {
  label: string;
  // Already translated; shown under the field and read out with it.
  error?: string;
  hint?: string;
} & (({ multiline?: false } & InputProps) | ({ multiline: true } & TextAreaProps));

// A labelled text box with an optional hint and error message.
// The label is tied to the box (htmlFor/id) and the hint and error are tied to it
// with aria-describedby, so screen readers read them when the box gets focus.
export function TextField({ label, error, hint, ...fieldProps }: TextFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
  const sharedProps = {
    id,
    className: styles.control,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {fieldProps.multiline ? (
        <textarea {...withoutMultiline(fieldProps)} {...sharedProps} />
      ) : (
        <input {...withoutMultiline(fieldProps)} {...sharedProps} />
      )}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

// `multiline` only chooses the element; it must not reach the HTML.
function withoutMultiline<Props extends { multiline?: boolean }>(props: Props) {
  const { multiline, ...rest } = props;
  void multiline;
  return rest;
}
