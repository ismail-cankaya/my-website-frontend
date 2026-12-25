import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { SECURITY_HEADERS } from "./src/config/securityHeaders";
import { getApiUrl } from "./src/lib/api-client";

// Points next-intl to our request config (kept under lib/i18n by our architecture rules).
const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

const nextConfig: NextConfig = {
  // Static shell + cached parts, dynamic only where we opt in.
  cacheComponents: true,
  partialPrefetching: true,
  // Dev only: lets a browser that opens the site by its network address
  // (the "Network:" line of `next dev`) load the dev scripts. Without it,
  // React never starts on that address and no animation runs.
  allowedDevOrigins: ["192.168.56.1"],
  // Do not tell visitors which framework and version the site runs on.
  poweredByHeader: false,
  async headers() {
    // Every page; the API answers under /api with its own headers.
    return [{ source: "/((?!api/).*)", headers: SECURITY_HEADERS }];
  },
  // The browser calls the API at the site's own address (/api/v1/...); the
  // Next.js server forwards it to Express (Phase 6, same-origin). Read at build time.
  // On the live server Caddy does this itself (my-website-backend/deploy/Caddyfile).
  async rewrites() {
    return [{ source: "/api/v1/:path*", destination: `${getApiUrl()}/api/v1/:path*` }];
  },
};

export default withNextIntl(nextConfig);
