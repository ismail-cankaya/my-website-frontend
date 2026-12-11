"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";

import { createProject } from "../browserApi";
import { emptyProjectContent } from "../projectDraft";
import styles from "./NewProjectButton.module.css";

// Creates an empty draft at once (POST /admin/projects) and opens its form.
// The project appears at the end of the list; deleting it leaves no trace.
export function NewProjectButton() {
  const t = useTranslations("admin.projects");
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleClick() {
    setIsPending(true);
    setHasError(false);

    try {
      const project = await createProject(emptyProjectContent());
      router.push(`/admin/projects/${project.id}`);
    } catch {
      setHasError(true);
    } finally {
      // Next.js keeps the list page (React Activity): the button must be ready on return.
      setIsPending(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      {hasError && (
        <p role="alert" className={styles.error}>
          {t("createFailed")}
        </p>
      )}
      <Button size="small" onClick={handleClick} disabled={isPending}>
        {isPending ? t("creating") : t("newProject")}
      </Button>
    </div>
  );
}
