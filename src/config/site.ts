// Brand information lives only here (see my-website-docs/design/brand.md).
// When the company name is decided, this is the only file to change.
export const siteConfig = {
  name: "Şirket Adı",
  shortName: "ŞA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "iletisim@example.com",
  location: {
    tr: "İstanbul · Türkiye",
    en: "Istanbul · Türkiye",
  },
  social: {
    github: "",
    linkedin: "",
    x: "",
  },
} as const;

// Main menu order. Labels come from messages/*.json ("navigation" keys).
export const NAVIGATION_ITEMS = [
  { key: "projects", href: "/projects" },
  { key: "blog", href: "/blog" },
  { key: "news", href: "/news" },
  { key: "about", href: "/about" },
] as const;

export const CONTACT_ITEM = { key: "contact", href: "/contact" } as const;
