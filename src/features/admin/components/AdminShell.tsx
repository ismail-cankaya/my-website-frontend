"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

import { siteConfig } from "@/config/site";

import type { AdminUser } from "../types";
import { UnsavedChangesProvider, useConfirmNavigation } from "../UnsavedChanges";
import styles from "./AdminShell.module.css";
import { SignOutButton } from "./SignOutButton";

// Panel sections. Blog posts and news share one section (Phase 6b, Decision 1).
const SECTIONS = [
  { key: "projects", href: "/admin/projects" },
  { key: "blog", href: "/admin/blog" },
  { key: "news", href: "/admin/news" },
  { key: "profile", href: "/admin/profile" },
  { key: "messages", href: "/admin/messages" },
] as const;

function isCurrentSection(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

type AdminShellProps = {
  admin: AdminUser;
  unreadMessages: number;
  children: ReactNode;
};

// The panel frame (Decision 3, A): a fixed menu on the left, the work area on the right.
// The provider lets menu links ask before leaving a form with unsaved changes.
export function AdminShell(props: AdminShellProps) {
  return (
    <UnsavedChangesProvider>
      <Shell {...props} />
    </UnsavedChangesProvider>
  );
}

// Plain next/link: the panel has no language in its address.
function Shell({ admin, unreadMessages, children }: AdminShellProps) {
  const t = useTranslations("admin.nav");
  const pathname = usePathname();
  const navigate = useConfirmNavigation();

  function handleLinkClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    // Ctrl/Cmd-click opens a new tab: nothing is lost here, let the browser do it.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    navigate(href);
  }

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
                    onClick={(event) => handleLinkClick(event, section.href)}
                  >
                    {t(section.key)}
                    {section.key === "messages" && unreadMessages > 0 && (
                      <span className={styles.badge}>
                        {unreadMessages}
                        <span className="visually-hidden"> {t("unread")}</span>
                      </span>
                    )}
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
