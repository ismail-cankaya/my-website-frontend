import type messages from "@/messages/tr.json";

import type { LOCALES } from "./routing";

// Tells next-intl our exact locales and message keys,
// so a typo like t("hero.titel") becomes a TypeScript error.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof LOCALES)[number];
    Messages: typeof messages;
  }
}
