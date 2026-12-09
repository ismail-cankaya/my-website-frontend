import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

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
};

export default withNextIntl(nextConfig);
