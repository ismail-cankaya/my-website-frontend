// Writes a date the way each language expects it:
//   "2026-12-04" -> "4 Aralık 2026" (tr) / "December 4, 2026" (en)
// The date is read and written in UTC, so it is the same day on every server and browser.
export function formatDate(isoDate: string, locale: string): string {
  const formatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return formatter.format(new Date(isoDate));
}
