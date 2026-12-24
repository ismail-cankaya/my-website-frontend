import { getLocale, getTranslations } from "next-intl/server";

import { getProfile } from "@/features/profile/api";
import { ProfileLinks } from "@/features/profile/components/ProfileLinks";
import { getSocialLinks } from "@/features/profile/profileView";

import styles from "./ContactDetails.module.css";

// Other ways to reach me, next to the form: location, e-mail and accounts.
// They come from the profile in the panel; what is not filled in is not shown.
export async function ContactDetails() {
  const t = await getTranslations("contact.details");
  const profile = await getProfile(await getLocale());
  const hasLinks = profile.email !== "" || getSocialLinks(profile).length > 0;

  if (!profile.location && !hasLinks) return null;

  return (
    <section aria-label={t("label")}>
      <dl className={styles.details}>
        {hasLinks && (
          <div>
            <dt className="caption muted">{t("links")}</dt>
            <dd>
              <ProfileLinks profile={profile} />
            </dd>
          </div>
        )}
        {profile.location && (
          <div>
            <dt className="caption muted">{t("location")}</dt>
            <dd>{profile.location}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
