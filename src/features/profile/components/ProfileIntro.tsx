import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/motion/FadeIn";
import { LineReveal } from "@/components/motion/LineReveal";
import { ButtonAnchor } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaImage } from "@/components/ui/MediaImage";
import { siteConfig } from "@/config/site";
import { getDocumentUrl } from "@/lib/media";

import type { Profile } from "../types";
import styles from "./ProfileIntro.module.css";
import { ProfileLinks } from "./ProfileLinks";

type ProfileIntroProps = {
  profile: Profile;
};

// The first screen of the about page: name, headline, links, the CV, and the photo if there is one.
export function ProfileIntro({ profile }: ProfileIntroProps) {
  const t = useTranslations("about");

  return (
    <header className={styles.intro}>
      <Container className={profile.photo ? `${styles.grid} ${styles.withPhoto}` : styles.grid}>
        <div>
          <FadeIn>
            <p className="eyebrow">{t("eyebrow")}</p>
          </FadeIn>
          <LineReveal lines={siteConfig.nameLines} className={`display ${styles.title}`} />
          <FadeIn delay={400} className={styles.details}>
            <p className="lead muted">{profile.headline || t("lead")}</p>
            {profile.location && <p className="small muted">{profile.location}</p>}
            <ProfileLinks profile={profile} />
            {profile.cv && (
              <div>
                <ButtonAnchor href={getDocumentUrl(profile.cv)} download={t("cvFileName")}>
                  {t("downloadCv")}
                </ButtonAnchor>
              </div>
            )}
          </FadeIn>
        </div>
        {profile.photo && (
          <FadeIn delay={200}>
            <MediaImage
              image={profile.photo}
              alt={profile.photoAlt || siteConfig.name}
              size="fill"
              className={styles.photo}
            />
          </FadeIn>
        )}
      </Container>
    </header>
  );
}
