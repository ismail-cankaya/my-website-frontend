"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { AppLocale } from "@/lib/i18n/routing";

import { getDisplayTitle } from "../display";
import { fieldError } from "../formErrors";
import { updatePostTranslation } from "../postForm";
import { getPostFormPath, getPostListPath } from "../postList";
import type { AdminPost, PostDraftContent, PostDraftTranslation } from "../types";
import { usePostActions } from "../usePostActions";
import { DraftEditorFrame } from "./DraftEditorFrame";
import { PostGeneralFields } from "./PostGeneralFields";
import { PostTranslationFields } from "./PostTranslationFields";

type PostEditorProps = {
  post: AdminPost;
  // The server's clock at render time, for "saved 2 hours ago".
  now: string;
};

// A new visit starts the form again from the saved draft; Back / Forward keep
// what was typed (same rule as ProjectEditor).
export function PostEditor(props: PostEditorProps) {
  const { bfcacheId } = useRouter();
  return <PostForm key={bfcacheId} {...props} />;
}

// The blog post / news form (Phase 6b): the shared frame filled with the
// post's "Genel" panel (type, cover) and the texts and body of each language.
function PostForm({ post, now }: PostEditorProps) {
  const t = useTranslations("admin");
  const tErrors = useTranslations("admin.errors");
  const actions = usePostActions(post);
  const { content, setContent, errors } = actions;
  const [locale, setLocale] = useState<AppLocale>("tr");

  function changeGeneral(changes: Partial<PostDraftContent>) {
    setContent((current) => ({ ...current, ...changes }));
  }

  function changeTranslation(changes: Partial<PostDraftTranslation>) {
    setContent((current) => updatePostTranslation(current, locale, changes));
  }

  function errorFor(path: string): string | undefined {
    const key = fieldError(errors, path);
    return key ? tErrors(key) : undefined;
  }

  // The breadcrumb follows the saved type: the post is in that list until the change is saved.
  const savedType = actions.saved.content.type;
  const titles = { tr: content.translations.tr.title, en: content.translations.en.title };
  const title = getDisplayTitle(titles, t("posts.untitled"));

  return (
    <DraftEditorFrame
      actions={actions}
      section={{ label: t(`posts.title.${savedType}`), href: getPostListPath(savedType) }}
      editorPath={getPostFormPath(post.id)}
      title={title}
      now={now}
      deleteDialog="deletePost"
      locale={locale}
      onLocaleChange={setLocale}
      general={
        <PostGeneralFields
          content={content}
          publishedAt={actions.saved.publishedAt}
          onChange={changeGeneral}
          errorFor={errorFor}
        />
      }
    >
      {/* key: each language gets its own fields and its own editor (and undo history). */}
      <PostTranslationFields
        key={locale}
        locale={locale}
        translation={content.translations[locale]}
        onChange={changeTranslation}
        errorFor={errorFor}
      />
    </DraftEditorFrame>
  );
}
