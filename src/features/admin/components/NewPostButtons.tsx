"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";

import { createPost } from "../browserApi";
import { emptyPostContent } from "../postDraft";
import { POSTS_PATH } from "../postList";
import type { PostType } from "../types";
import styles from "./NewPostButtons.module.css";

// "Yeni blog yazısı" and "Yeni haber": each creates an empty draft of its type
// at once (POST /admin/posts) and opens its form. Deleting it leaves no trace.
export function NewPostButtons() {
  const t = useTranslations("admin.posts");
  const router = useRouter();
  const [pendingType, setPendingType] = useState<PostType | null>(null);
  const [hasError, setHasError] = useState(false);

  async function create(type: PostType) {
    setPendingType(type);
    setHasError(false);

    try {
      const post = await createPost(emptyPostContent(type));
      router.push(`${POSTS_PATH}/${post.id}`);
    } catch {
      setHasError(true);
    } finally {
      // Next.js keeps the list page (React Activity): the buttons must be ready on return.
      setPendingType(null);
    }
  }

  const isPending = pendingType !== null;

  return (
    <div className={styles.wrapper}>
      {hasError && (
        <p role="alert" className={styles.error}>
          {t("createFailed")}
        </p>
      )}
      <Button variant="ghost" size="small" onClick={() => create("news")} disabled={isPending}>
        {pendingType === "news" ? t("creating") : t("newNews")}
      </Button>
      <Button size="small" onClick={() => create("blog")} disabled={isPending}>
        {pendingType === "blog" ? t("creating") : t("newBlog")}
      </Button>
    </div>
  );
}
