export type MetricFormat = "number" | "percent" | "multiplier";

export type MetricFormatOptions = {
  locale: string;
  format?: MetricFormat;
  // Digits after the decimal separator: 99.9 -> 1
  decimals?: number;
};

// Writes a number the way each language expects it:
//   percent    99.9 -> "%99,9" (tr)  /  "99.9%" (en)
//   multiplier    3 -> "3×"
//   number     1200 -> "1.200" (tr) /  "1,200" (en)
export function formatMetric(
  value: number,
  { locale, format = "number", decimals = 0 }: MetricFormatOptions,
): string {
  const digits = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };

  if (format === "percent") {
    return new Intl.NumberFormat(locale, { style: "percent", ...digits }).format(value / 100);
  }

  const formattedNumber = new Intl.NumberFormat(locale, digits).format(value);

  return format === "multiplier" ? `${formattedNumber}×` : formattedNumber;
}
