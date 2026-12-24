import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { ClosingCta } from "@/features/home/components/ClosingCta";
import { Hero } from "@/features/home/components/Hero";
import { Showcase } from "@/features/home/components/Showcase";
import { Statement } from "@/features/home/components/Statement";
import { Stats } from "@/features/home/components/Stats";
import { Story } from "@/features/home/components/Story";
import { LatestPosts } from "@/features/posts/components/LatestPosts";
import { FeaturedProjects } from "@/features/projects/components/FeaturedProjects";
import { PersonJsonLd } from "@/features/profile/components/PersonJsonLd";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  const t = await getTranslations("metadata");

  return buildPageMetadata({ locale, description: t("description"), hrefFor: () => "/" });
}

// Home page. Pages stay thin: they only put sections in order.
export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <Statement />
      <Stats />
      <Showcase />
      <Story />
      <FeaturedProjects />
      <LatestPosts />
      <ClosingCta />
    </>
  );
}
