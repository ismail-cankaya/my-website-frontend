import { Instrument_Sans, JetBrains_Mono } from "next/font/google";

// next/font downloads the fonts at build time and serves them from our own domain:
// no request to Google from the visitor, no layout shift while loading.
// "latin-ext" contains the Turkish letters (ğ, ş, ı, İ).
export const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
