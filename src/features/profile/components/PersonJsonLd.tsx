import { getLocale } from "next-intl/server";

import { siteConfig } from "@/config/site";
import { getPathname } from "@/lib/i18n/navigation";
import { getImageUrl } from "@/lib/media";
import { absoluteUrl } from "@/lib/seo/absoluteUrl";
import { JsonLd } from "@/lib/seo/JsonLd";

import { getProfile } from "../api";
import { getSocialLinks } from "../profileView";

// Tells search engines who the site is about and which accounts are theirs.
// Only what the profile holds; the e-mail address stays out (spam robots read this).
export async function PersonJsonLd() {
  const locale = await getLocale();
  const profile = await getProfile(locale);
  const accounts = getSocialLinks(profile).map((link) => link.href);

  return (
    <JsonLd
      data={{
        "@type": "Person",
        name: siteConfig.name,
        url: absoluteUrl(getPathname({ locale, href: "/about" })),
        ...(profile.headline && { jobTitle: profile.headline }),
        ...(profile.photo && { image: absoluteUrl(getImageUrl(profile.photo)) }),
        ...(accounts.length > 0 && { sameAs: accounts }),
      }}
    />
  );
}
