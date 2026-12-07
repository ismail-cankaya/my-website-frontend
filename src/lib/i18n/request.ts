import { getRequestConfig } from "next-intl/server";
import { locale as getRootLocale } from "next/root-params";

import { DEFAULT_LOCALE, isAppLocale } from "./routing";

// Runs on the server for every render: decides the language and loads its texts.
export default getRequestConfig(async () => {
  const requestedLocale = await getRootLocale();
  const locale = isAppLocale(requestedLocale) ? requestedLocale : DEFAULT_LOCALE;

  const messages = (await import(`../../messages/${locale}.json`)).default;

  return { locale, messages };
});
