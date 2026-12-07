import { siteConfig } from "@/config/site";
import { Link } from "@/lib/i18n/navigation";

import styles from "./Logo.module.css";

type LogoProps = {
  // Accessible name of the link, e.g. "Şirket Adı, Ana sayfa".
  homeLabel: string;
};

// Text logo (wordmark) until the real logo is designed (design/brand.md).
// When the SVG logo arrives, only this component changes.
export function Logo({ homeLabel }: LogoProps) {
  return (
    <Link href="/" className={styles.logo} aria-label={`${siteConfig.name}, ${homeLabel}`}>
      {siteConfig.name}
    </Link>
  );
}
