import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo/absoluteUrl";

// /robots.txt: everything may be read except the panel, draft previews and the
// API. The API's pictures stay open: link previews and image search need them.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/v1/media/"],
      disallow: ["/admin", "/api/", "/*/preview/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
