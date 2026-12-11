"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";

import { createPost } from "../browserApi";
import { emptyPostContent } from "../postDraft";
import { getPostFormPath } from "../postList";
import type { PostType } from "../types";
import styles from "./NewPostButton.module.css";

type NewPostButtonProps = {
  type: PostType;
};

// "Yeni blog yazısı" on the blog list, "Yeni haber" on the news list: creates an
// empty draft of that type at once (POST /admin/posts) and opens its form.
// Deleting it leaves no trace.
export function NewPostButton({ type }: NewPostButtonProps) {
  const t = useTranslations("admin.posts");
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleClick() {
    setIsPending(true);
    setHasError(false);

    try {
      const post = await createPost(emptyPostContent(type));
      router.push(getPostFormPath(post.id));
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
        {isPending ? t("creating") : t(`new.${type}`)}
      </Button>
    </div>
  );
}
