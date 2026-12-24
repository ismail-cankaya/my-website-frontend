// Brand information lives only here (see my-website-docs/design/brand.md).
// Everything else about the owner (headline, location, e-mail, accounts, CV)
// is edited in the panel: features/profile.
export const siteConfig = {
  name: "İsmail Çankaya",
  // The name as the large title of the about page, one part per line.
  nameLines: ["İsmail", "Çankaya"] as string[],
  shortName: "İÇ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

// Main menu order. Labels come from messages/*.json ("navigation" keys).
// "news" is shown only while there is published news (features/shell).
export const NAVIGATION_ITEMS = [
  { key: "projects", href: "/projects" },
  { key: "blog", href: "/blog" },
  { key: "news", href: "/news" },
  { key: "about", href: "/about" },
] as const;

export const CONTACT_ITEM = { key: "contact", href: "/contact" } as const;
