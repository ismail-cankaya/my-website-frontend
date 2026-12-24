import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { PrivacyNotice } from "@/features/legal/components/PrivacyNotice";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("privacy");

  return buildPageMetadata({
    locale,
    title: t("title"),
    description: t("lead"),
    hrefFor: () => "/privacy",
  });
}

// /tr/gizlilik and /en/privacy
export default function PrivacyPage() {
  return <PrivacyNotice />;
}
