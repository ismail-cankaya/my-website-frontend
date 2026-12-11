"use client";

import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import { ProductMock } from "@/components/ui/ProductMock";

import { MOCK_VISUALS, POST_LIMITS, type MockVisual } from "../types";
import styles from "./FigureView.module.css";

function toVisual(value: unknown): MockVisual {
  return MOCK_VISUALS.find((visual) => visual === value) ?? "dashboard";
}

// How a picture (Figure) looks inside the editor: the drawing, a choice of
// drawing, the caption and a remove button. Changes go to the node's attributes
// (updateAttributes); the document itself is never typed into here.
export function FigureView({ node, updateAttributes, deleteNode, selected }: NodeViewProps) {
  const t = useTranslations("admin.editor.figure");
  const tVisuals = useTranslations("admin.form.visuals");
  const id = useId();
  const visual = toVisual(node.attrs.visual);
  const caption = typeof node.attrs.caption === "string" ? node.attrs.caption : "";

  return (
    <NodeViewWrapper
      as="figure"
      className={selected ? `${styles.figure} ${styles.selected}` : styles.figure}
      data-type="figure"
    >
      <div className={styles.drawing} contentEditable={false}>
        <ProductMock variant={visual} size="small" />
      </div>
      <div className={styles.controls} contentEditable={false}>
        <label htmlFor={`${id}-visual`} className={styles.label}>
          {t("visual")}
        </label>
        <select
          id={`${id}-visual`}
          className={styles.control}
          value={visual}
          onChange={(event) => updateAttributes({ visual: event.target.value })}
        >
          {MOCK_VISUALS.map((option) => (
            <option key={option} value={option}>
              {tVisuals(option)}
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-caption`} className={styles.label}>
          {t("caption")}
        </label>
        <input
          id={`${id}-caption`}
          className={styles.control}
          value={caption}
          maxLength={POST_LIMITS.figureCaption}
          onChange={(event) => updateAttributes({ caption: event.target.value })}
        />
        <button type="button" className={styles.remove} onClick={deleteNode}>
          {t("remove")}
        </button>
      </div>
    </NodeViewWrapper>
  );
}
