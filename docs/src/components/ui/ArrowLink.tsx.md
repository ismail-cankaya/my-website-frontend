# `src/components/ui/ArrowLink.tsx`

> **Özet:** Sonunda ok olan metin bağlantısı ("Tüm projeler →"). Üzerine gelince ok hafifçe kayar. `direction="back"` ile ok başa gelir ve sola bakar ("← Tüm projeler").

## Nasıl çalışır?
1. Dile duyarlı `Link`'i sarar; `href` olarak iç ad verilir (`"/projects"`), adres dile göre yazılır.
2. Ok bir `span` içindedir ve `aria-hidden="true"`'dur: ekran okuyucu "sağ ok" demez, yalnızca metni okur.

## Kod üzerinden açıklama
```ts
type ArrowLinkProps = ComponentProps<typeof Link> & { direction?: "forward" | "back" };
```
`ComponentProps<typeof Link>` next-intl `Link`'inin kabul ettiği bütün özellikleri alır. Böylece ArrowLink'e `href={{ pathname: "/projects/[slug]", params: { slug } }}` gibi tipli adresler de verilebilir.

## Kullanılan kavramlar
- **Wrapper component:** Var olan bir bileşeni görünüm ekleyerek sarmak.
- **Erişilebilirlik:** Süs karakterlerini `aria-hidden` ile gizlemek.

## Bağlantılı dosyalar
- `ArrowLink.module.css`, `src/lib/i18n/navigation.ts`
- `FeaturedProjects.tsx`, `Showcase.tsx`, `ProjectHeader.tsx`
