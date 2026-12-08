# `src/lib/format/formatDate.ts`

> **Özet:** Bir tarihi her dilin kendi biçiminde yazar: `4 Aralık 2026` / `December 4, 2026`.

## Ne işe yarar?
Yazı listelerinde, yazı başlığında ve kartlarda tarih gösterilir. Ay adları ve sıralama dile göre değişir; bunu elle yazmak yerine tarayıcı ve Node'un içinde gelen **Intl** API'si kullanılır.

## Kod üzerinden açıklama
```ts
const formatter = new Intl.DateTimeFormat(locale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
return formatter.format(new Date(isoDate));
```
- `month: "long"`: ayın tam adı ("Aralık").
- `timeZone: "UTC"`: `new Date("2026-12-04")` UTC gece yarısı olarak okunur. Saat dilimi verilmezse Türkiye'de doğru, ama örneğin ABD'deki bir sunucuda bir gün önce ("3 Aralık") gösterebilirdi. Hem okuma hem yazma UTC olunca tarih her yerde aynı gün kalır. Bu, sunucu ile tarayıcının farklı metin üretmesini (hydration uyuşmazlığı) da önler.

## Kullanılan kavramlar
- **Internationalization (i18n): `Intl.DateTimeFormat`**, **Saat dilimi (time zone) ve UTC**, **Pure function**

## Bağlantılı dosyalar
- `formatDate.test.ts`, `formatMetric.ts` (sayılar için aynı yaklaşım)
- `src/features/posts/components/PostRow.tsx`, `ArticleHeader.tsx`, `PostCard.tsx`
