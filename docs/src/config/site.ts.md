# `src/config/site.ts`

> **Özet:** Marka bilgilerinin (şirket adı, e-posta, konum, sosyal medya) ve ana menü sırasının tutulduğu tek dosya. Şirket adı belli olduğunda yalnızca bu dosya değişir.

## Ne işe yarar?
Logo, footer, sayfa başlıkları ve menü bu bilgileri buradan okur. Ad 40 farklı yere yazılmış olsaydı değişiklik 40 düzenleme demek olurdu. Bkz. `my-website-docs/design/brand.md`.

## Kod üzerinden açıklama
```ts
url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
```
Site adresi ortam değişkeninden gelir; tanımlı değilse yerel adres kullanılır. `??` (**nullish coalescing**): sol taraf `null` veya `undefined` ise sağ tarafı al. Canlı ortamda `.env` ile gerçek alan adı verilir (Twelve-Factor App: ayarlar koddan değil ortamdan gelir).

```ts
} as const;
```
Nesnenin tüm alanlarını salt okunur ve tam değerli tip yapar. Böylece `siteConfig.name = "..."` gibi kazara değişiklik derleme hatası verir.

```ts
export const NAVIGATION_ITEMS = [
  { key: "projects", href: "/projects" },
  ...
] as const;
```
Menüde yalnızca **anahtar** ve **adres** var, görünen metin yok. Metin `messages/*.json`'daki `navigation.projects` anahtarından gelir. Böylece menü sırası tek yerde, çeviriler kendi dosyalarında kalır (**separation of concerns**).

## Phase 7d–7e: kişisel site
Ad artık İsmail Çankaya. E-posta, konum ve hesaplar buradan çıktı; panelden düzenlenen profile taşındı.

## Kullanılan kavramlar
- **Single Source of Truth**, **Configuration as code**, **Twelve-Factor App (config)**, **Separation of concerns**

## Bağlantılı dosyalar
- `src/components/ui/Logo.tsx`, `src/components/layout/SiteHeader.tsx`, `SiteFooter.tsx`, `src/app/[locale]/layout.tsx`
- `.env.example`

## Dikkat
- Menüye yeni öğe eklerken `messages/tr.json` ve `en.json` dosyalarına aynı anahtarla metin eklenmelidir; yoksa TypeScript hata verir.
