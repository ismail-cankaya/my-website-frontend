# `src/features/projects/components/FeaturedProjects.tsx`

> **Özet:** Ana sayfadaki "Projeler" bölümü: başlık, "Tüm projeler →" bağlantısı ve öne çıkan üç proje kartı.

## Nasıl çalışır?
1. Aktif dil `getLocale()` ile alınır.
2. `getFeaturedProjects(locale)` öne çıkan ilk üç projeyi verir.
3. Başlık bloğu belirerek gelir; kartları `ProjectGrid` dizer.

## Kod üzerinden açıklama
```ts
const locale = await getLocale();
```
next-intl'in sunucu fonksiyonu; dili `request.ts` üzerinden kök parametreden (`/tr`) okur. Dönen tip `"tr" | "en"`'dir, doğrudan `api.ts`'e verilebilir.

**Neden `features/projects/` altında?** Ana sayfada gösterilse de proje verisini ve proje kartını kullanır; projeye ait bir parçadır. Ana sayfa yalnızca onu yerleştirir.

## Phase 7d–7e: kişisel site
Öne çıkan proje yoksa bölüm görünmez.

## Kullanılan kavramlar
- **Async Server Component**, **Feature-Based Architecture**, **Facade**

## Bağlantılı dosyalar
- `FeaturedProjects.module.css`, `ProjectGrid.tsx`, `../api.ts`
- `src/components/ui/SectionHeading.tsx`, `ArrowLink.tsx`
