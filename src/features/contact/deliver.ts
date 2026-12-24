import { headers } from "next/headers";

import { ApiError, getApiUrl, requestJson } from "@/lib/api-client";
import type { AppLocale } from "@/lib/i18n/routing";

import type { ContactMessage } from "./schema";

export type DeliveryResult = "sent" | "tooMany" | "failed";

// The API limits messages per visitor. This request comes from the Next.js
// server, so the visitor's address is passed on the way a proxy would.
async function visitorHeaders(): Promise<HeadersInit | undefined> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor ? { "X-Forwarded-For": forwardedFor } : undefined;
}

/** Hands a valid message to the backend (POST /api/v1/contact), which stores it. */
export async function deliverContactMessage(
  message: ContactMessage,
  locale: AppLocale,
): Promise<DeliveryResult> {
  try {
    await requestJson<void>(`${getApiUrl()}/api/v1/contact`, {
      method: "POST",
      headers: await visitorHeaders(),
      body: JSON.stringify({ ...message, locale }),
    });
    return "sent";
  } catch (error) {
    if (error instanceof ApiError) return error.status === 429 ? "tooMany" : "failed";
    throw error;
  }
}
