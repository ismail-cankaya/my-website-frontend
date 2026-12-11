"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import type { AdminUser } from "../types";
import styles from "./AdminShell.module.css";
import { SignOutButton } from "./SignOutButton";

// Panel sections. Blog and news arrive in Phase 6b.
const SECTIONS = [{ key: "projects", href: "/admin/projects" }] as const;

function isCurrentSection(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

type AdminShellProps = {
  admin: AdminUser;
  children: ReactNode;
};

// The panel frame (Decision 3, A): a fixed menu on the left, the work area on the right.
// Plain next/link: the panel has no language in its address.
export function AdminShell({ admin, children }: AdminShellProps) {
  const t = useTranslations("admin.nav");
  const pathname = usePathname();

  return (
    <div className={styles.shell}>
      <a href="#admin-content" className={`visually-hidden ${styles.skipLink}`}>
        {t("skipToContent")}
      </a>
      <aside className={styles.sidebar}>
        <p className={styles.brand}>
          {siteConfig.name} · {t("brand")}
        </p>
        <nav aria-label={t("label")}>
          <ul className={styles.links}>
            {SECTIONS.map((section) => {
              const isCurrent = isCurrentSection(pathname, section.href);
              return (
                <li key={section.key}>
                  <Link
                    href={section.href}
                    className={isCurrent ? `${styles.link} ${styles.current}` : styles.link}
                    aria-current={isCurrent ? "page" : undefined}
                  >
                    {t(section.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className={styles.account}>
          <p className={styles.name}>{admin.name}</p>
          <SignOutButton />
        </div>
      </aside>
      <main id="admin-content" className={styles.content}>
        {children}
      </main>
    </div>
  );
}
