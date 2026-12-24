# `src/features/posts/components/LatestPosts.tsx`

> **Özet:** Ana sayfadaki "Son yazılar" bölümü: kum panel içinde en yeni üç yazı (blog ve haber karışık) ve tüm yazılara bağlantı.

## Ne işe yarar?
Prototip V2'nin 7. bölümüdür. Phase 3a'da yazı verisi olmadığı için ertelenmişti. Ana sayfada öne çıkan projelerden sonra, kapanış çağrısından önce gelir.

## Kod üzerinden açıklama
```tsx
const posts = await getLatestPosts(locale);
```
Türe bakmadan en yeni üç yazı. Satırdaki "Blog / Haber" etiketi türü gösterir.

```tsx
<Panel tone="sand">
  <Reveal><SectionHeading title={t("title")} action={<ArrowLink href="/blog">{t("action")}</ArrowLink>} /></Reveal>
  <PostList posts={posts} label={t("title")} />
</Panel>
```
Kum panel: lacivert sayfada açık bir yüzey (Karar 005). Panelin içindeki her şey `panel-sand` sınıfı sayesinde koyu metin ve kobalt bağlantı rengine kendiliğinden döner.

## Phase 7d–7e: kişisel site
Yazı yoksa bölüm görünmez.

## Kullanılan kavramlar
- **Async Server Component**, **Composition**, **Theme tokens (panel tonu)**

## Bağlantılı dosyalar
- `LatestPosts.module.css`, `PostList.tsx`, `../api.ts`, `src/app/[locale]/(navy)/page.tsx`
