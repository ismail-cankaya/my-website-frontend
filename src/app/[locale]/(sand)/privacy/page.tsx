import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { PrivacyNotice } from "@/features/legal/components/PrivacyNotice";
import { buildAlternates } from "@/lib/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("privacy");

  return {
    title: t("title"),
    description: t("lead"),
    alternates: buildAlternates(locale, () => "/privacy"),
  };
}

// /tr/gizlilik and /en/privacy
export default function PrivacyPage() {
  return <PrivacyNotice />;
}
