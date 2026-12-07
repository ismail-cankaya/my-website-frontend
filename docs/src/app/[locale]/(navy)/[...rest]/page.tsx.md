# `src/app/[locale]/(navy)/[...rest]/page.tsx`

> **Özet:** Karşılığı olmayan bütün adresleri (`/tr/olmayan-sayfa`) yakalar ve sitenin kendi 404 sayfasını gösterir.

## Ne işe yarar?
`[...rest]` bir **catch-all segment**'tir: kendinden sonra gelen her yolu (bir veya birden fazla parça) yakalar. Gerçek sayfalar (`about`, `projects`...) daha özel oldukları için önceliklidir; catch-all yalnızca hiçbir sayfa eşleşmezse devreye girer.

**Neden gerekli?** Next.js'in varsayılan 404'ü dil bilgisinden ve sitenin header/footer'ından habersizdir. Bu dosya bilinmeyen adresi `(navy)` grubunun içine çeker. `notFound()` çağrıldığında aynı gruptaki `not-found.tsx` header, footer ve doğru dille gösterilir; HTTP durum kodu da 404 olur.

## Kod üzerinden açıklama
```tsx
export default function CatchAllPage() {
  notFound();
}
```
`notFound()` özel bir hata fırlatır. Next.js bu hatayı yakalar ve en yakın `not-found.tsx`'i render eder. Fonksiyon hiçbir zaman normal bir şekilde dönmez (TypeScript'te dönüş tipi `never`).

## Kullanılan kavramlar
- **Catch-all route**, **Route specificity**, **HTTP 404**

## Bağlantılı dosyalar
- `not-found.tsx`, `e2e/i18n.spec.ts` (404 testi)
