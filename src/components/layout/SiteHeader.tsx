"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { CONTACT_ITEM, NAVIGATION_ITEMS } from "@/config/site";
import { useScrolled } from "@/lib/hooks/useScrolled";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { Logo } from "@/components/ui/Logo";

import { LanguageSwitcher } from "./LanguageSwitcher";
import styles from "./SiteHeader.module.css";

const MOBILE_MENU_ID = "mobile-menu";

type SiteHeaderProps = {
  showNews: boolean;
};

// Fixed top bar. Gets thinner (72 -> 56px) and shows a bottom line once the page scrolls.
// On small screens the menu collapses behind a button.
export function SiteHeader({ showNews }: SiteHeaderProps) {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const isScrolled = useScrolled();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const items = NAVIGATION_ITEMS.filter((item) => item.key !== "news" || showNews);

  useEffect(() => {
    if (!isMenuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.documentElement.dataset.menuOpen = "true";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      delete document.documentElement.dataset.menuOpen;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  const headerClassNames = [
    styles.header,
    isScrolled && styles.compact,
    isMenuOpen && styles.menuOpen,
  ];

  return (
    <header className={headerClassNames.filter(Boolean).join(" ")}>
      <div className={styles.bar}>
        <Logo homeLabel={t("home")} />

        <nav aria-label={t("label")} className={styles.desktopNav}>
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={styles.navLink}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <Link href={CONTACT_ITEM.href} className={styles.contactLink}>
            {t(CONTACT_ITEM.key)}
          </Link>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span className={styles.menuIcon} aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav
        id={MOBILE_MENU_ID}
        aria-label={t("label")}
        className={styles.mobileMenu}
        hidden={!isMenuOpen}
      >
        <ul>
          {[...items, CONTACT_ITEM].map((item) => (
            <li key={item.key}>
              <Link href={item.href} className={styles.mobileLink} onClick={closeMenu}>
                {t(item.key)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
