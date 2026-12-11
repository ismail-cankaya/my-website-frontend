import { LOCALES } from "@/lib/i18n/routing";

// The first door of the admin panel, used by proxy.ts before every page request.
// It only checks that a session cookie is present: whether the session is valid
// is always decided by the API (/auth/me), which the pages ask.

export const DEFAULT_ADMIN_PATH = "/admin/projects";
export const LOGIN_PATH = "/admin/login";

export function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

// Draft previews live in the site's language tree: /tr/preview/..., /en/preview/...
export function isPreviewPath(pathname: string): boolean {
  return LOCALES.some((locale) => pathname.startsWith(`/${locale}/preview/`));
}

export function getLoginPath(nextPath: string): string {
  return `${LOGIN_PATH}?next=${encodeURIComponent(nextPath)}`;
}

/** Where to send this request instead, or null to let it through. */
export function getAdminGateRedirect(pathname: string, hasSession: boolean): string | null {
  if (pathname === "/admin" || pathname === "/admin/") return DEFAULT_ADMIN_PATH;
  if (pathname === LOGIN_PATH) return null;

  const isProtected = isAdminPath(pathname) || isPreviewPath(pathname);
  if (isProtected && !hasSession) return getLoginPath(pathname);

  return null;
}

// "//evil.com" and "/\evil.com" are read by browsers as another site's address.
function leavesTheSite(path: string): boolean {
  return path.includes("//") || path.includes("\\");
}

/**
 * The page to open after signing in (?next=…). Only panel and preview pages
 * are accepted, so a link cannot use the sign-in page to send an admin elsewhere.
 */
export function safeNextPath(value: string | null | undefined): string {
  if (!value || leavesTheSite(value)) return DEFAULT_ADMIN_PATH;
  if (isAdminPath(value) || isPreviewPath(value)) return value;
  return DEFAULT_ADMIN_PATH;
}
