# `src/components/motion/SmoothScroll.tsx`

> **Özet:** Lenis kütüphanesini başlatarak fare tekerleğiyle kaydırmayı basamaklı değil yumuşak ve akıcı hale getirir. Ekrana hiçbir şey çizmez.

## Ne işe yarar?
Apple sayfalarındaki "yağ gibi" kaydırma hissinin kaynağı budur. Ayrıca ileride kaydırmaya bağlı animasyonların (hero'nun çekilmesi, büyüyen görsel) titremeden akmasını sağlar.

## Nasıl çalışır? (adım adım)
1. Bileşen tarayıcıda yüklenince `useEffect` çalışır.
2. Kullanıcı hareketi azaltmayı seçtiyse hiçbir şey yapılmaz (guard clause).
3. `new Lenis({ autoRaf: true })` kaydırmayı devralır. `autoRaf`, Lenis'in kendi `requestAnimationFrame` döngüsünü yönetmesi demektir.
4. Bileşen kaldırılırsa veya tercih değişirse `lenis.destroy()` ile temizlenir.

## Kod üzerinden açıklama
```tsx
useEffect(() => {
  if (prefersReducedMotion) return;
  const lenis = new Lenis({ autoRaf: true, anchors: true });
  return () => lenis.destroy();
}, [prefersReducedMotion]);
```
- **`useEffect`**: Render bittikten sonra tarayıcıda çalışan kod. Sunucuda çalışmaz; `window` gibi tarayıcı nesneleri burada güvenle kullanılır.
- **Cleanup fonksiyonu** (`return () => ...`): Effect'in açtığı şeyi kapatır. Olmasaydı sayfa değiştikçe üst üste Lenis örnekleri birikirdi (**memory leak**, bellek sızıntısı).
- **Bağımlılık dizisi** (`[prefersReducedMotion]`): değer değişirse effect temizlenip yeniden çalışır.
- `anchors: true`: `#main-content` gibi sayfa içi bağlantılar da yumuşak kayar.

```tsx
import "lenis/dist/lenis.css";
```
Lenis'in gerekli birkaç CSS kuralı.

```tsx
return null;
```
Bileşen yalnızca bir yan etki başlatır, görsel bir şey üretmez.

## Kullanılan kavramlar
- **Side effect & cleanup**, **Guard clause**, **requestAnimationFrame**, **Memory leak**

## Bağlantılı dosyalar
- `src/app/[locale]/layout.tsx`
- `my-website-docs/decisions/006-motion.md`
