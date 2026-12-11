"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { LOGIN_PATH } from "../adminGate";
import { signOut } from "../browserApi";
import styles from "./SignOutButton.module.css";

// Ends the session and opens the sign-in page. Even if the request fails
// (API down), the admin lands on the sign-in page: nothing to retry here.
export function SignOutButton() {
  const t = useTranslations("admin.nav");
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function handleClick() {
    setIsPending(true);
    await signOut().catch(() => undefined);
    router.replace(LOGIN_PATH);
    // Next.js keeps the panel (React Activity): the button must be ready after signing in again.
    setIsPending(false);
  }

  return (
    <button type="button" className={styles.button} onClick={handleClick} disabled={isPending}>
      {t("signOut")}
    </button>
  );
}
