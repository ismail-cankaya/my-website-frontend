# `src/components/ui/Logo.tsx`

> **Özet:** Şirket adını yazı olarak gösteren ve ana sayfaya giden logo bağlantısı. Gerçek logo tasarlanana kadar yazı logosu (wordmark) kullanılır.

## Ne işe yarar?
Header'ın solunda durur. Ad `siteConfig.name`'den gelir. Logo SVG olarak geldiğinde yalnızca bu bileşen değişir, kullanan yerler değişmez. Bu, **encapsulation** (kapsülleme) ilkesidir: değişebilecek bir detay tek bir bileşenin içine saklanır.

## Kod üzerinden açıklama
```tsx
<Link href="/" className={styles.logo} aria-label={`${siteConfig.name}, ${homeLabel}`}>
```
Ekran okuyucu bu bağlantıyı "İsmail Çankaya, Ana sayfa" diye okur. Kullanıcı bağlantının nereye gittiğini anlar. `homeLabel` dışarıdan gelir, çünkü metin dile göre değişir ("Home" / "Ana sayfa") ve metinler bileşene gömülmez.

## Phase 7d–7e: kişisel site
Logo, sahibinin adıdır.

## Kullanılan kavramlar
- **Encapsulation**, **Accessible name (`aria-label`)**

## Bağlantılı dosyalar
- `Logo.module.css`, `src/config/site.ts`, `SiteHeader.tsx`
- `my-website-docs/design/brand.md`
