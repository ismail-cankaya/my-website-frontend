import { getLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { PageShell, type PageTheme } from "@/components/layout/PageShell";
import { getPosts } from "@/features/posts/api";
import { getProfile } from "@/features/profile/api";
import { ProfileLinks } from "@/features/profile/components/ProfileLinks";
import { EMPTY_PROFILE } from "@/features/profile/types";
import { ApiError } from "@/lib/api-client";
import type { AppLocale } from "@/lib/i18n/routing";

// The frame is on every page, so it must stand even when the API does not
// answer: the menu then has no "News" and the footer no links.
async function readOr<T>(read: Promise<T>, fallback: T): Promise<T> {
  try {
    return await read;
  } catch (error) {
    if (error instanceof ApiError) return fallback;
    throw error;
  }
}

async function hasNews(locale: AppLocale): Promise<boolean> {
  return (await getPosts(locale, "news")).length > 0;
}

type SiteFrameProps = {
  theme: PageTheme;
  children: ReactNode;
};

// PageShell filled with what depends on the content: "News" is in the menu only
// while there is news, the footer shows the location and accounts of the profile.
export async function SiteFrame({ theme, children }: SiteFrameProps) {
  const locale = await getLocale();
  const [showNews, profile] = await Promise.all([
    readOr(hasNews(locale), false),
    readOr(getProfile(locale), EMPTY_PROFILE),
  ]);

  return (
    <PageShell
      theme={theme}
      showNews={showNews}
      footer={
        <>
          {profile.location && <p>{profile.location}</p>}
          <ProfileLinks profile={profile} />
        </>
      }
    >
      {children}
    </PageShell>
  );
}
