import { siteConfig } from "@/config/site";
import { Link } from "@/lib/i18n/navigation";

import styles from "./Logo.module.css";

type LogoProps = {
  // Accessible name of the link, e.g. "İsmail Çankaya, Ana sayfa".
  homeLabel: string;
};

// The name is the logo (design/brand.md).
export function Logo({ homeLabel }: LogoProps) {
  return (
    <Link href="/" className={styles.logo} aria-label={`${siteConfig.name}, ${homeLabel}`}>
      {siteConfig.name}
    </Link>
  );
}
