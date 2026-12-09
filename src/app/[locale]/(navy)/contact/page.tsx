import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { ContactIntro } from "@/features/contact/components/ContactIntro";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { buildAlternates } from "@/lib/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("contact");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates(locale, () => "/contact"),
  };
}

// /tr/iletisim and /en/contact
export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactSection />
    </>
  );
}
