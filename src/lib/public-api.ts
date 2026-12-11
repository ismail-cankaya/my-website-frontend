import { ApiError, getApiUrl } from "./api-client";

// Helpers for the site's reads from the API's public endpoints (server side).

type Query = Record<string, string | undefined>;

/** The full address of a public endpoint: publicApiUrl("/posts", { locale: "tr" }). */
export function publicApiUrl(path: string, query: Query): string {
  const search = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (value !== undefined) search.set(name, value);
  }
  return `${getApiUrl()}/api/v1${path}?${search.toString()}`;
}

/** True when the API says there is no such item: 404, or 400 for an address it cannot read. */
export function isMissing(error: unknown): boolean {
  return error instanceof ApiError && (error.status === 404 || error.status === 400);
}
