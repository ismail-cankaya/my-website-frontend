# `src/components/layout/NotFoundView.tsx`

> **Özet:** "Sayfa bulunamadı" içeriği: 404 etiketi, başlık, açıklama ve ana sayfaya dönüş butonu, iki dilde.

## Ne işe yarar?
Phase 3b'de yazı detayları kum temalı `(sand)` grubuna geldi. `notFound()` en yakın `not-found.tsx` dosyasını arar; `(sand)` grubunun kendi dosyası olmasaydı olmayan bir yazı adresi Next.js'in süssüz varsayılan 404 sayfasını gösterirdi (header ve footer olmadan). Bu yüzden içerik tek bir bileşene taşındı ve iki grubun `not-found.tsx` dosyası onu çizer. Tema, grubun layout'undan gelir: kayıp bir yazı kum, kayıp bir sayfa lacivert zeminde görünür.

## Kod üzerinden açıklama
```tsx
const t = await getTranslations("notFound");
```
Sunucu bileşeninde çeviriler `await` ile alınır. Dil, kök layout'taki `[locale]` parametresinden gelir.

```tsx
<h1 className="h1">{t("title")}</h1>
<ButtonLink href="/">{t("action")}</ButtonLink>
```
Global tipografi sınıfları ile bileşene özel yerleşim (`NotFoundView.module.css`) birlikte kullanılır.

## Kullanılan kavramlar
- **Async Server Component**
- **DRY (Don't Repeat Yourself):** aynı içerik iki yerde yazılmaz, bir bileşen iki dosyada kullanılır.
- **Error UI file convention:** `not-found.tsx`

## Bağlantılı dosyalar
- `src/app/[locale]/(navy)/not-found.tsx`, `src/app/[locale]/(sand)/not-found.tsx`
- `NotFoundView.module.css`, `src/messages/*.json` (`notFound`)
