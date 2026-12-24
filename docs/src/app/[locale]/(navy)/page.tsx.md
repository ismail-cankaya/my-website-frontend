# `src/app/[locale]/(navy)/page.tsx`

> **Özet:** Ana sayfa (`/tr`, `/en`). Bölümleri sırayla dizer ve iki dilin adresini arama motorlarına bildirir.

## Ne işe yarar?
Sayfa dosyaları **ince** tutulur (mimari kural): veri çekmez, stil içermez, yalnızca bölümleri sıraya koyar. Sıra prototip V2 ile aynıdır:

1. `Hero`: ilk ekran
2. `Statement`: kelime kelime aydınlanan ifade
3. `Stats`: sayan rakamlar
4. `Showcase`: öne çıkan ürün paneli
5. `Story`: sabitlenen anlatım (kum panel)
6. `FeaturedProjects`: üç proje kartı
7. `LatestPosts`: kum panelde en yeni üç yazı (Phase 3b)
8. `ClosingCta`: iletişim daveti

"Son yazılar" bölümü Phase 3b'de prototip V2'deki yerine, projeler ile kapanış arasına eklendi.

## Kod üzerinden açıklama
```ts
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { alternates: buildAlternates(locale, () => "/") };
}
```
**Metadata API:** Next.js bu fonksiyonun sonucunu sayfanın `<head>`'ine yazar. Burada `canonical` ve `hreflang` bağlantıları üretilir. Başlık eklenmez; kök layout'taki varsayılan başlık (`İsmail Çankaya`) kullanılır.

```tsx
return (
  <>
    <Hero />
    ...
  </>
);
```
**Fragment (`<>...</>`):** Birden çok bölümü fazladan bir `div` üretmeden döndürür.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır: bağlantı önizlemesi eklendi.

## Kullanılan kavramlar
- **Thin pages**, **Composition**, **Metadata API**, **Fragment**

## Bağlantılı dosyalar
- `src/features/home/components/*`, `src/features/projects/components/FeaturedProjects.tsx`, `src/features/posts/components/LatestPosts.tsx`
- `src/lib/i18n/alternates.ts`, `e2e/home.spec.ts`
