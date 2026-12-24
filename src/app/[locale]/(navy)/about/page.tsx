import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { AboutStatement } from "@/features/about/components/AboutStatement";
import { Principles } from "@/features/about/components/Principles";
import { ClosingCta } from "@/features/home/components/ClosingCta";
import { getProfile } from "@/features/profile/api";
import { Bio } from "@/features/profile/components/Bio";
import { PersonJsonLd } from "@/features/profile/components/PersonJsonLd";
import { ProfileIntro } from "@/features/profile/components/ProfileIntro";
import { Skills } from "@/features/profile/components/Skills";
import { Timeline } from "@/features/profile/components/Timeline";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("about");

  return buildPageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    hrefFor: () => "/about",
  });
}

// /tr/hakkimda and /en/about. The profile comes from the panel; its empty parts
// are left out. Ends with the same call to action as the home page.
export default async function AboutPage() {
  const profile = await getProfile(await getLocale());

  return (
    <>
      <PersonJsonLd />
      <ProfileIntro profile={profile} />
      <Bio text={profile.bio} />
      <AboutStatement />
      <Skills groups={profile.skills} />
      <Timeline entries={profile.timeline} />
      <Principles />
      <ClosingCta />
    </>
  );
}
