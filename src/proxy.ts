import { NextResponse, type NextRequest } from "next/server";
import createProxy from "next-intl/middleware";

import { getAdminGateRedirect, isAdminPath } from "@/features/admin/adminGate";
import { SESSION_COOKIE } from "@/features/admin/session";
import { routing } from "@/lib/i18n/routing";

const intlProxy = createProxy(routing);

// Runs before every matching request:
// 1. Admin and preview pages: without a session cookie → the sign-in page (adminGate.ts).
// 2. /admin/... is a single-language panel: it skips language routing.
// 3. Everything else: "/" -> "/tr" or "/en" (from the browser language or the saved cookie).
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const redirectTo = getAdminGateRedirect(pathname, request.cookies.has(SESSION_COOKIE));

  if (redirectTo) return NextResponse.redirect(new URL(redirectTo, request.url));
  if (isAdminPath(pathname)) return NextResponse.next();

  return intlProxy(request);
}

export const config = {
  // Skip Next.js internals, API routes and files with an extension (images, fonts, robots.txt...).
  // "\\." is a literal dot in the pattern. A single "\." would become "." (any character)
  // inside a JS string and exclude almost every address from the proxy.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
