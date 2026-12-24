import { useTranslations } from "next-intl";

import { getSocialLinks } from "../profileView";
import type { Profile } from "../types";
import styles from "./ProfileLinks.module.css";

type ProfileLinksProps = {
  profile: Profile;
};

// The e-mail address and accounts that are filled in, as a row of text links.
export function ProfileLinks({ profile }: ProfileLinksProps) {
  const t = useTranslations("profile");
  const socialLinks = getSocialLinks(profile);

  if (!profile.email && socialLinks.length === 0) return null;

  return (
    <ul className={styles.links} aria-label={t("linksLabel")}>
      {profile.email && (
        <li>
          <a href={`mailto:${profile.email}`} className={styles.link}>
            {profile.email}
          </a>
        </li>
      )}
      {socialLinks.map(({ name, href }) => (
        <li key={name}>
          {/* rel="me": tells other sites that the account and this site are one person */}
          <a href={href} rel="me noopener" className={styles.link}>
            {t(`social.${name}`)}
          </a>
        </li>
      ))}
    </ul>
  );
}
