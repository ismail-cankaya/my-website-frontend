import { getRequestConfig } from "next-intl/server";
import { locale as getRootLocale } from "next/root-params";

import { DEFAULT_LOCALE, isAppLocale } from "./routing";

// The admin panel (/admin, Phase 6) is outside the [locale] tree, so it has no
// language in its address. It is Turkish only and also gets its own texts
// (messages/admin.tr.json), which never travel to the public site's pages.
async function loadAdminMessages() {
  const siteMessages = (await import("../../messages/tr.json")).default;
  const adminMessages = (await import("../../messages/admin.tr.json")).default;

  return { ...siteMessages, admin: adminMessages };
}

// Runs on the server for every render: decides the language and loads its texts.
export default getRequestConfig(async () => {
  const requestedLocale = await getRootLocale();

  if (requestedLocale === undefined) {
    return { locale: DEFAULT_LOCALE, messages: await loadAdminMessages() };
  }

  const locale = isAppLocale(requestedLocale) ? requestedLocale : DEFAULT_LOCALE;
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return { locale, messages };
});
