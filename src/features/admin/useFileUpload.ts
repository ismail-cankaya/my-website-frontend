"use client";

import { useState } from "react";

import { ApiError } from "@/lib/api-client";

import { uploadFile } from "./browserApi";
import { MAX_UPLOAD_BYTES, type MediaItem } from "./types";

// Message keys under admin.upload.errors.
export type UploadErrorKey = "tooLarge" | "unreadable" | "sessionExpired" | "generic";

function toErrorKey(error: unknown): UploadErrorKey {
  if (!(error instanceof ApiError)) return "generic";
  if (error.status === 413) return "tooLarge";
  if (error.status === 400) return "unreadable";
  return error.status === 401 ? "sessionExpired" : "generic";
}

/**
 * Uploads one file at a time and hands the stored file to `onUploaded`.
 * Files over the limit are refused before they are sent.
 */
export function useFileUpload(onUploaded: (item: MediaItem) => void) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<UploadErrorKey | null>(null);

  async function upload(file: File) {
    if (file.size > MAX_UPLOAD_BYTES) {
      setError("tooLarge");
      return;
    }

    setIsUploading(true);
    setError(null);
    try {
      onUploaded(await uploadFile(file));
    } catch (caught) {
      setError(toErrorKey(caught));
    } finally {
      setIsUploading(false);
    }
  }

  return { upload, isUploading, error };
}
