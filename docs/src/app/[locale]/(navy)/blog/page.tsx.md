# `src/app/[locale]/(navy)/blog/page.tsx`

> **Özet:** Blog liste sayfası: `/tr/blog`, `/en/blog`. Başlık bölümü ve yazı listesi.

## Ne işe yarar?
Sayfa ince kalır (`architecture.md`): yalnızca bölümleri sıraya koyar ve sayfa bilgilerini (metadata) verir. İçerik `features/posts/` bileşenlerindedir. `(navy)` grubunda olduğu için lacivert temalıdır.

## Kod üzerinden açıklama
```tsx
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("posts.blog");
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: buildAlternates(locale, () => "/blog") };
}
```
Sekme başlığı ("Blog · İsmail Çankaya"), arama motoru açıklaması, `canonical` ve iki dilin `hreflang` bağlantıları.

```tsx
<PostsIntro type="blog" />
<PostIndex type="blog" />
```
Haber sayfası aynı bileşenleri `type="news"` ile çizer.

## Phase 7g: arama, etiketler, RSS
Tarayıcılar beslemeyi `<head>` içindeki bağlantıdan bulur.

## Phase 8: SEO ve erişilebilirlik
`buildPageMetadata` kullanılır: bağlantı önizlemesi eklendi.

## Kullanılan kavramlar
- **Thin pages**, **Metadata API**, **Route groups**

## Bağlantılı dosyalar
- `src/features/posts/components/PostsIntro.tsx`, `PostIndex.tsx`, `../news/page.tsx`
