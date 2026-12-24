# `src/features/posts/components/ArticleHeader.tsx`

> **Özet:** Makalenin ilk ekranı: geri bağlantısı, tür etiketi, tarih, okuma süresi, başlık, özet ve yazar.

## Ne işe yarar?
Prototip `article.html`'in üst bölümüdür. Yalnızca CSS animasyonları kullanır (`FadeIn`, `LineReveal`); JavaScript yüklenmeden önce görünür, başlık hiçbir zaman boş kalmaz.

## Kod üzerinden açıklama
```tsx
<ArrowLink href={POST_LIST_PATHNAMES[post.type]} direction="back">
  {t(`${post.type}.back`)}
</ArrowLink>
```
Geri bağlantısı yazının türüne göre doğru listeye gider: "Tüm yazılar" → `/tr/blog`, "Tüm haberler" → `/tr/haberler`.

```tsx
<time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
<span>{t("readingTime", { minutes: post.readingMinutes })}</span>
```
- `<time dateTime>`: makineler (arama motorları) tarihi `2026-12-04` olarak okur, insanlar "4 Aralık 2026" görür.
- `"{minutes} dk okuma"`: çeviri metnine değer yerleştirme (**ICU message format**).

```ts
function getInitials(name: string, locale: string): string {
  ...word[0].toLocaleUpperCase(locale)
}
```
Profil fotoğrafı gelene kadar (Phase 6) yazarın baş harfleri gösterilir. `toLocaleUpperCase("tr")`: Türkçede `i` → `İ` olur; düz `toUpperCase` bunu `I` yapardı.

```tsx
{!isCompanyAuthor && <p className="small muted">{siteConfig.name}</p>}
```
Yazar şirketin kendisiyse (haberler) alt satırdaki şirket adı tekrar edilmez.

## Phase 7d–7e: kişisel site
Yazar adının altındaki şirket adı kaldırıldı.

## Kullanılan kavramlar
- **Semantic HTML: `<time>`**, **ICU message format**, **Locale-aware string işlemleri**, **Progressive enhancement (CSS animasyonu)**

## Bağlantılı dosyalar
- `ArticleHeader.module.css`, `../paths.ts`, `src/lib/format/formatDate.ts`, `src/config/site.ts`
