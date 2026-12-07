import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Points next-intl to our request config (kept under lib/i18n by our architecture rules).
const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

const nextConfig: NextConfig = {
  // Static shell + cached parts, dynamic only where we opt in.
  cacheComponents: true,
  partialPrefetching: true,
};

export default withNextIntl(nextConfig);
