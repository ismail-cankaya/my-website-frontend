# `src/app/[locale]/(navy)/page.tsx`

> **Özet:** Ana sayfa (`/tr`, `/en`). Şimdilik yalnızca hero bölümünü gösterir; diğer bölümler Phase 3'te eklenecek.

## Ne işe yarar?
Mimari kural: **sayfalar incedir.** Sayfa dosyası veri çeker ve bölümleri sıraya koyar; bölümlerin kendisi `features/` altındadır. Phase 3'te bu dosya şuna benzeyecek:
```tsx
<Hero />
<Statement />
<FeaturedProjects projects={projects} />
<LatestPosts posts={posts} />
```
Sayfaya bakan kişi sayfanın yapısını tek bakışta görür.

## Kod üzerinden açıklama
```tsx
export default function HomePage() {
  return <Hero />;
}
```
Next.js `page.tsx` dosyasının **default export**'unu sayfa olarak kullanır. Dosya adı (`page`) ve konumu (`(navy)` → lacivert, `[locale]` → dil) sayfanın adresini ve temasını belirler.

## Kullanılan kavramlar
- **File-system routing**, **Thin pages / Feature-Based Architecture**

## Bağlantılı dosyalar
- `src/features/home/components/Hero.tsx`
