"use client";

import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import { useTranslations } from "next-intl";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import styles from "./EditorToolbar.module.css";
import {
  applyBlockStyle,
  BLOCK_STYLES,
  readToolbarState,
  type BlockStyle,
  type ToolbarState,
} from "./toolbarState";

type EditorToolbarProps = {
  editor: Editor;
  // Labels the toolbar with the field it belongs to ("Gövde araçları").
  label: string;
  isLinkOpen: boolean;
  onLinkClick: () => void;
};

// A button in the toolbar: its text (also its name), whether it is on, what it does.
type ToolButton = {
  key: string;
  content: ReactNode;
  pressed?: (state: ToolbarState) => boolean;
  disabled?: (state: ToolbarState) => boolean;
  run: () => void;
};

// The buttons above the post body: paragraph style, text marks, link, lists,
// quote, note box, picture, undo / redo. Only one control is in the Tab order;
// the arrow keys move between them, so Tab goes straight on to the text.
export function EditorToolbar({ editor, label, isLinkOpen, onLinkClick }: EditorToolbarProps) {
  const t = useTranslations("admin.editor.toolbar");
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => readToolbarState(current),
  });
  const controls = useRef<Array<HTMLElement | null>>([]);
  const [focusIndex, setFocusIndex] = useState(0);

  const chain = () => editor.chain().focus();
  const buttons: ToolButton[] = [
    {
      key: "bold",
      content: <strong>{t("bold")}</strong>,
      pressed: (current) => current.bold,
      run: () => chain().toggleBold().run(),
    },
    {
      key: "italic",
      content: <em>{t("italic")}</em>,
      pressed: (current) => current.italic,
      run: () => chain().toggleItalic().run(),
    },
    {
      key: "code",
      content: <code>{t("code")}</code>,
      pressed: (current) => current.code,
      run: () => chain().toggleCode().run(),
    },
    {
      key: "link",
      content: t("link"),
      pressed: (current) => current.link || isLinkOpen,
      run: onLinkClick,
    },
    {
      key: "bulletList",
      content: t("bulletList"),
      pressed: (current) => current.bulletList,
      run: () => chain().toggleBulletList().run(),
    },
    {
      key: "orderedList",
      content: t("orderedList"),
      pressed: (current) => current.orderedList,
      run: () => chain().toggleOrderedList().run(),
    },
    {
      key: "blockquote",
      content: t("blockquote"),
      pressed: (current) => current.blockquote,
      run: () => chain().toggleBlockquote().run(),
    },
    {
      key: "callout",
      content: t("callout"),
      pressed: (current) => current.callout,
      run: () => chain().toggleCallout().run(),
    },
    {
      key: "figure",
      content: t("figure"),
      run: () => chain().insertFigure().run(),
    },
    {
      key: "undo",
      content: t("undo"),
      disabled: (current) => !current.canUndo,
      run: () => chain().undo().run(),
    },
    {
      key: "redo",
      content: t("redo"),
      disabled: (current) => !current.canRedo,
      run: () => chain().redo().run(),
    },
  ];

  // The style menu is control 0; the buttons follow.
  const controlCount = buttons.length + 1;

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    // Also keeps a closed style menu from changing its choice with these keys.
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (focusIndex + step + controlCount) % controlCount;
    setFocusIndex(next);
    controls.current[next]?.focus();
  }

  function register(index: number) {
    return (element: HTMLElement | null) => {
      controls.current[index] = element;
    };
  }

  function rovingProps(index: number) {
    return {
      ref: register(index),
      tabIndex: index === focusIndex ? 0 : -1,
      onFocus: () => setFocusIndex(index),
    };
  }

  return (
    <div role="toolbar" aria-label={label} className={styles.toolbar} onKeyDown={moveFocus}>
      <select
        {...rovingProps(0)}
        className={styles.select}
        aria-label={t("blockStyle")}
        value={state.blockStyle}
        onChange={(event) => applyBlockStyle(editor, event.target.value as BlockStyle)}
      >
        {BLOCK_STYLES.map((style) => (
          <option key={style} value={style}>
            {t(`blockStyles.${style}`)}
          </option>
        ))}
      </select>
      {buttons.map((button, index) => {
        const isDisabled = button.disabled?.(state) ?? false;
        return (
          <button
            key={button.key}
            {...rovingProps(index + 1)}
            type="button"
            className={styles.button}
            aria-pressed={button.pressed ? button.pressed(state) : undefined}
            // aria-disabled keeps the button reachable with the arrow keys.
            aria-disabled={isDisabled || undefined}
            // The editor keeps its selection: a mouse press must not move focus away first.
            onMouseDown={(event) => event.preventDefault()}
            onClick={isDisabled ? undefined : button.run}
          >
            {button.content}
          </button>
        );
      })}
    </div>
  );
}
