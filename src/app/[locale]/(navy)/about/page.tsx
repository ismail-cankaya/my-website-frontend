import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { AboutIntro } from "@/features/about/components/AboutIntro";
import { AboutStatement } from "@/features/about/components/AboutStatement";
import { AboutStats } from "@/features/about/components/AboutStats";
import { HowWeWork } from "@/features/about/components/HowWeWork";
import { Principles } from "@/features/about/components/Principles";
import { ClosingCta } from "@/features/home/components/ClosingCta";
import { buildAlternates } from "@/lib/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("about");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates(locale, () => "/about"),
  };
}

// /tr/hakkimizda and /en/about. Ends with the same call to action as the home page.
export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutStatement />
      <Principles />
      <AboutStats />
      <HowWeWork />
      <ClosingCta />
    </>
  );
}
