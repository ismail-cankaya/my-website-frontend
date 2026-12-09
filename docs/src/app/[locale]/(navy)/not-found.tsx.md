# `src/app/[locale]/(navy)/not-found.tsx`

> **Özet:** `(navy)` grubundaki bir sayfa `notFound()` çağırdığında gösterilen 404 ekranı.

## Ne işe yarar?
Next.js, `notFound()` çağrıldığında ağaçta yukarı doğru en yakın `not-found.tsx` dosyasını arar. Bu dosya `(navy)` grubunun içinde olduğu için 404 ekranı bu grubun layout'u ile, yani lacivert temayla, header ve footer ile açılır. İçeriğin kendisi `NotFoundView` bileşenindedir; iki grup aynı içeriği paylaşır.

## Kod üzerinden açıklama
```tsx
export default function NotFoundPage() {
  return <NotFoundView />;
}
```
Dosya yalnızca ortak bileşeni çizer. `[...rest]/page.tsx` bilinmeyen bütün adresleri buraya yönlendirir.

## Kullanılan kavramlar
- **Error UI file convention**, **Route groups**

## Bağlantılı dosyalar
- `src/components/layout/NotFoundView.tsx`
