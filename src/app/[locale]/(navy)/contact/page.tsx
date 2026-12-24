import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { ContactIntro } from "@/features/contact/components/ContactIntro";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("contact");

  return buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    hrefFor: () => "/contact",
  });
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
