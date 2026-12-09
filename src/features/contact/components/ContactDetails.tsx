import { useLocale, useTranslations } from "next-intl";

import { siteConfig } from "@/config/site";
import { isAppLocale } from "@/lib/i18n/routing";

import styles from "./ContactDetails.module.css";

// Other ways to reach us, next to the form: email, city and how fast we reply.
// Values come from the brand config, so they change in one place.
export function ContactDetails() {
  const t = useTranslations("contact.details");
  const locale = useLocale();
  const location = isAppLocale(locale) ? siteConfig.location[locale] : siteConfig.location.tr;

  return (
    <section aria-label={t("label")}>
      <dl className={styles.details}>
        <div>
          <dt className="caption muted">{t("email")}</dt>
          <dd>
            <a href={`mailto:${siteConfig.email}`} className={styles.link}>
              {siteConfig.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="caption muted">{t("location")}</dt>
          <dd>{location}</dd>
        </div>
        <div>
          <dt className="caption muted">{t("response")}</dt>
          <dd>{t("responseValue")}</dd>
        </div>
      </dl>
    </section>
  );
}
