import createProxy from "next-intl/middleware";

import { routing } from "@/lib/i18n/routing";

// Runs before every matching request:
// "/" -> "/tr" or "/en" (from the browser language or the saved cookie).
export default createProxy(routing);

export const config = {
  // Skip Next.js internals, API routes and files with an extension (images, fonts, robots.txt...).
  // "\\." is a literal dot in the pattern. A single "\." would become "." (any character)
  // inside a JS string and exclude almost every address from the proxy.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
