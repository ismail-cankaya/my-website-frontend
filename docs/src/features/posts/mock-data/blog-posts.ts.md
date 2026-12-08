# `src/features/posts/mock-data/blog-posts.ts`

> **Özet:** İki uzun sahte blog yazısı (TR + EN): prototipteki "Monolitten servislere geçiş" ve "PostgreSQL'de sorgu performansı".

## Ne işe yarar?
Sayfalar gerçek veri gelmeden tasarlanıp test edilebilsin diye. İlk yazı bilerek **her blok tipini** içerir (paragraf, ara başlık, alıntı, satır içi kod, kod bloğu, liste, not kutusu, görsel, bağlantı); gövde çizicinin her parçası gerçek bir sayfada görülür. İçerik `design/prototype/article.html` sayfasından alındı.

## Kod üzerinden açıklama
```ts
const N_PLUS_ONE_CODE_TR = `// Önce: her proje için ayrı sorgu (N+1)
...`;
```
Kod örnekleri **template literal** (ters tırnak) ile yazılır; satır sonları ve girintiler olduğu gibi korunur. Türkçe yazıdaki kod yorumları Türkçe, İngilizce yazınınki İngilizcedir.

```ts
const monolith: Post = { id, type: "blog", publishedAt: "2026-12-04", cover: "dashboard", translations: { tr: {...}, en: {...} } };
```
Her yazı `Post` tipindedir; eksik bir alan veya yanlış bir blok tipi derlemede yakalanır.

Dosyalar 250 satır sınırı (`architecture.md`) yüzünden bölündü: kısa blog yazıları `more-blog-posts.ts`'te, haberler `news-posts.ts`'te.

## Kullanılan kavramlar
- **Mock data**, **Template literals**, **Type annotation ile veri doğrulama**

## Bağlantılı dosyalar
- `builders.ts`, `index.ts`, `../types.ts`
