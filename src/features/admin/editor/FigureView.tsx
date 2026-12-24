"use client";

import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import { ContentVisual } from "@/components/ui/ContentVisual";

import { FilePicker } from "../components/FilePicker";
import {
  IMAGE_TYPES,
  MOCK_VISUALS,
  POST_LIMITS,
  type ContentImage,
  type MediaItem,
  type MockVisual,
} from "../types";
import styles from "./FigureView.module.css";

function toVisual(value: unknown): MockVisual {
  return MOCK_VISUALS.find((visual) => visual === value) ?? "dashboard";
}

type FieldProps<Value> = { id: string; value: Value; onChange: (value: Value) => void };

function DrawingField({ id, value, onChange }: FieldProps<MockVisual>) {
  const t = useTranslations("admin.editor.figure");
  const tVisuals = useTranslations("admin.form.visuals");

  return (
    <>
      <label htmlFor={id} className={styles.label}>
        {t("visual")}
      </label>
      <select
        id={id}
        className={styles.control}
        value={value}
        onChange={(event) => onChange(toVisual(event.target.value))}
      >
        {MOCK_VISUALS.map((option) => (
          <option key={option} value={option}>
            {tVisuals(option)}
          </option>
        ))}
      </select>
    </>
  );
}

// The uploaded picture's description, and the way back to a drawing.
function AltField({
  id,
  value,
  onChange,
  onRemoveImage,
}: FieldProps<string> & { onRemoveImage: () => void }) {
  const t = useTranslations("admin.editor.figure");
  const tUpload = useTranslations("admin.upload");

  return (
    <>
      <label htmlFor={id} className={styles.label}>
        {t("alt")}
      </label>
      <input
        id={id}
        className={styles.control}
        value={value}
        maxLength={POST_LIMITS.imageAlt}
        onChange={(event) => onChange(event.target.value)}
      />
      <button type="button" className={styles.remove} onClick={onRemoveImage}>
        {tUpload("removeImage")}
      </button>
    </>
  );
}

// How a picture (Figure) looks inside the editor: an uploaded image or a
// drawing, its description, the caption and a remove button. Changes go to the node's attributes
// (updateAttributes); the document itself is never typed into here.
export function FigureView({ node, updateAttributes, deleteNode, selected }: NodeViewProps) {
  const t = useTranslations("admin.editor.figure");
  const tUpload = useTranslations("admin.upload");
  const id = useId();
  const visual = toVisual(node.attrs.visual);
  const image = node.attrs.image as ContentImage | null;
  const alt = typeof node.attrs.alt === "string" ? node.attrs.alt : "";
  const caption = typeof node.attrs.caption === "string" ? node.attrs.caption : "";

  function handleUploaded({ id: imageId, width, height }: MediaItem) {
    if (width === null || height === null) return;
    updateAttributes({ image: { id: imageId, width, height } });
  }

  return (
    <NodeViewWrapper
      as="figure"
      className={selected ? `${styles.figure} ${styles.selected}` : styles.figure}
      data-type="figure"
    >
      <div className={styles.drawing} contentEditable={false}>
        <ContentVisual image={image} alt={alt} drawing={visual} size="small" />
      </div>
      <div className={styles.controls} contentEditable={false}>
        <FilePicker
          label={image ? tUpload("replaceImage") : tUpload("chooseImage")}
          accept={IMAGE_TYPES}
          onUploaded={handleUploaded}
        />
        {image ? (
          <AltField
            id={`${id}-alt`}
            value={alt}
            onChange={(value) => updateAttributes({ alt: value })}
            onRemoveImage={() => updateAttributes({ image: null, alt: "" })}
          />
        ) : (
          <DrawingField
            id={`${id}-visual`}
            value={visual}
            onChange={(value) => updateAttributes({ visual: value })}
          />
        )}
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
