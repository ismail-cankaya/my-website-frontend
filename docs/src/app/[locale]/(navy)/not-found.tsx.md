# `src/app/[locale]/(navy)/not-found.tsx`

> **Özet:** "Sayfa bulunamadı" ekranı: 404 etiketi, açıklama ve ana sayfaya dönüş butonu, iki dilde.

## Ne işe yarar?
`notFound()` çağrıldığında Next.js bu dosyayı gösterir. `(navy)` grubunun içinde olduğu için lacivert temayla, header ve footer ile açılır. Kullanıcı bir hatayla karşılaşsa da sitenin içinde kalır.

## Kod üzerinden açıklama
```tsx
const t = await getTranslations("notFound");
```
Sunucu bileşeninde çeviriler `await` ile alınır. Dil, kök layout'taki `[locale]` parametresinden otomatik gelir.

```tsx
<p className="eyebrow">{t("eyebrow")}</p>
<h1 className="h1">{t("title")}</h1>
```
Global tipografi sınıfları (`typography.css`) ile bileşene özel yerleşim (`not-found.module.css`) birlikte kullanılır.

## Kullanılan kavramlar
- **Error UI file convention**, **Async Server Component**

## Bağlantılı dosyalar
- `not-found.module.css`, `[...rest]/page.tsx`, `src/messages/*.json` (`notFound`)
