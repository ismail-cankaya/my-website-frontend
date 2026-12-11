"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import type { PostBody } from "@/features/posts/types";
import type { AppLocale } from "@/lib/i18n/routing";

import { isSameContent } from "../draftForm";
import { toPostBody } from "../postBody";
import { EditorToolbar } from "./EditorToolbar";
import { createPostExtensions } from "./extensions";
import { applyLink, getLinkHref, removeLink } from "./linkCommands";
import { LinkForm } from "./LinkForm";
import styles from "./PostBodyEditor.module.css";

type PostBodyEditorProps = {
  label: string;
  locale: AppLocale;
  value: PostBody;
  onChange: (body: PostBody) => void;
  // Already translated; shown under the editor and read out with it.
  error?: string;
};

// The post body, written with Tiptap (Phase 6b, Decision 2).
// The form owns the content (value); the editor reports every change in the
// site's shape (toPostBody). When the form changes the body itself ("Değişiklikleri
// at" brings back the published text), the editor is given the new body.
export function PostBodyEditor({ label, locale, value, onChange, error }: PostBodyEditorProps) {
  const t = useTranslations("admin.editor");
  const id = useId();
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  // The body this editor last reported: tells its own changes from the form's.
  const lastReported = useRef(value);

  const editor = useEditor({
    extensions: createPostExtensions(),
    content: value,
    // Next.js draws the page on the server first; the editor starts in the browser.
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: styles.content,
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": `${id}-label`,
        lang: locale,
      },
    },
    onUpdate: ({ editor: current }) => {
      const body = toPostBody(current.getJSON());
      lastReported.current = body;
      onChange(body);
    },
  });

  useEffect(() => {
    if (!editor || isSameContent(value, lastReported.current)) return;
    lastReported.current = value;
    editor.commands.setContent(value, { emitUpdate: false });
  }, [editor, value]);

  // aria-invalid and the error's id change with the form; the editor's own
  // element is outside React, so they are set on it here.
  useEffect(() => {
    if (!editor) return;
    editor.setOptions({
      editorProps: {
        attributes: {
          ...editor.options.editorProps.attributes,
          "aria-invalid": error ? "true" : "false",
          "aria-describedby": error ? `${id}-error` : "",
        },
      },
    });
  }, [editor, error, id]);

  return (
    <div className={styles.field}>
      <span id={`${id}-label`} className={styles.label}>
        {label}
      </span>
      <div className={error ? `${styles.frame} ${styles.invalid}` : styles.frame}>
        {editor && (
          <EditorToolbar
            editor={editor}
            label={t("toolbar.label", { field: label })}
            isLinkOpen={isLinkOpen}
            onLinkClick={() => setIsLinkOpen((open) => !open)}
          />
        )}
        {editor && isLinkOpen && (
          <LinkForm
            initialHref={getLinkHref(editor)}
            onApply={(href) => applyLink(editor, href)}
            onRemove={() => removeLink(editor)}
            onClose={() => setIsLinkOpen(false)}
          />
        )}
        <EditorContent editor={editor} />
      </div>
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
