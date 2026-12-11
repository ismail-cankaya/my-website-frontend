import type adminMessages from "@/messages/admin.tr.json";
import type messages from "@/messages/tr.json";

import type { LOCALES } from "./routing";

// Tells next-intl our exact locales and message keys,
// so a typo like t("hero.titel") becomes a TypeScript error.
// "admin" exists only inside the admin panel (see request.ts).
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof LOCALES)[number];
    Messages: typeof messages & { admin: typeof adminMessages };
  }
}
