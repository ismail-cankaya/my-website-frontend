import { notFound } from "next/navigation";

// Catches every address that has no page (e.g. /tr/xyz) and shows our 404,
// so it gets the site header, footer and translations.
export default function CatchAllPage() {
  notFound();
}
