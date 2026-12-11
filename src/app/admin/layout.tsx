import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { MotionProvider } from "@/components/motion/MotionProvider";
import { siteConfig } from "@/config/site";
import { instrumentSans, jetBrainsMono } from "@/styles/fonts";
import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.meta");
  const panelName = `${siteConfig.name} · ${t("title")}`;

  return {
    title: { default: panelName, template: `%s · ${panelName}` },
    // The panel must never appear in search results.
    robots: { index: false, follow: false },
  };
}

// The admin panel's own root layout (Phase 6): outside the [locale] tree, so
// it renders its own <html>. Turkish only, sand background (decision 005).
// No smooth scrolling: the panel is a work screen, not a story page.
export default function AdminRootLayout({ children }: { children: ReactNode }) {
  const fontVariables = `${instrumentSans.variable} ${jetBrainsMono.variable}`;

  return (
    <html lang="tr" className={fontVariables}>
      <body data-theme="sand">
        <NextIntlClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
