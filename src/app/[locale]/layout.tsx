import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import type { ReactNode } from "react";

import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { siteConfig } from "@/config/site";
import { LOCALES, isAppLocale } from "@/lib/i18n/routing";
import { instrumentSans, jetBrainsMono } from "@/styles/fonts";
import "@/styles/globals.css";

// Build both language versions ahead of time: /tr and /en.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
    description: t("description"),
  };
}

// Root layout: the only place that renders <html> and <body>.
export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getRootLocale();
  if (!isAppLocale(locale)) notFound();

  const fontVariables = `${instrumentSans.variable} ${jetBrainsMono.variable}`;

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <NextIntlClientProvider>
          <MotionProvider>
            <SmoothScroll />
            {children}
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
