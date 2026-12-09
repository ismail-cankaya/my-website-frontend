# `src/app/[locale]/(sand)/not-found.tsx`

> **Özet:** `(sand)` grubundaki bir sayfa `notFound()` çağırdığında gösterilen 404 ekranı.

## Ne işe yarar?
Next.js, `notFound()` çağrıldığında ağaçta yukarı doğru en yakın `not-found.tsx` dosyasını arar. Bu dosya `(sand)` grubunun içinde olduğu için 404 ekranı bu grubun layout'u ile, yani kum temayla, header ve footer ile açılır. İçeriğin kendisi `NotFoundView` bileşenindedir; iki grup aynı içeriği paylaşır.

## Kod üzerinden açıklama
```tsx
export default function NotFoundPage() {
  return <NotFoundView />;
}
```
Dosya yalnızca ortak bileşeni çizer. Phase 3b'de eklendi: olmayan bir yazı adresi (`/tr/blog/olmayan-yazi`) bu dosyaya düşer.

## Kullanılan kavramlar
- **Error UI file convention**, **Route groups**

## Bağlantılı dosyalar
- `src/components/layout/NotFoundView.tsx`
