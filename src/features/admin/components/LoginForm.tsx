"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { ApiError } from "@/lib/api-client";

import { signIn } from "../browserApi";
import styles from "./LoginForm.module.css";

type LoginErrorKey = "invalidCredentials" | "tooManyAttempts" | "missingFields" | "generic";

const ERROR_KEYS: Record<string, LoginErrorKey> = {
  INVALID_CREDENTIALS: "invalidCredentials",
  TOO_MANY_REQUESTS: "tooManyAttempts",
  VALIDATION_ERROR: "missingFields",
};

function getErrorKey(error: unknown): LoginErrorKey {
  if (error instanceof ApiError) return ERROR_KEYS[error.code] ?? "generic";
  return "generic";
}

type LoginFormProps = {
  // Where to go after signing in; already checked by safeNextPath.
  next: string;
};

// E-mail + password. On success the API sets the session cookie and we open
// the page the admin was heading to. On failure the password is cleared.
export function LoginForm({ next }: LoginFormProps) {
  const t = useTranslations("admin.login");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [errorKey, setErrorKey] = useState<LoginErrorKey | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setErrorKey(null);

    try {
      await signIn(email, password);
      router.replace(next);
      // Next.js keeps visited pages (React Activity): leave the form empty and ready,
      // so the password is not still there after signing out.
      setPassword("");
      setIsPending(false);
    } catch (error) {
      setErrorKey(getErrorKey(error));
      setPassword("");
      setIsPending(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {errorKey && (
        <p role="alert" className={styles.error}>
          {t(`errors.${errorKey}`)}
        </p>
      )}
      <TextField
        label={t("email")}
        type="email"
        name="email"
        autoComplete="username"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <TextField
        label={t("password")}
        type="password"
        name="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <Button type="submit" disabled={isPending} className={styles.submit}>
        {isPending ? t("submitting") : t("submit")}
      </Button>
    </form>
  );
}
