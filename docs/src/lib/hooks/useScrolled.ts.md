# `src/lib/hooks/useScrolled.ts`

> **Özet:** Sayfa belirli bir mesafeden (varsayılan 8px) fazla kaydırıldıysa `true`, değilse `false` döndüren React hook'u.

## Ne işe yarar?
Header, sayfa kaydırılınca incelir ve alt çizgisi belirir. Header'ın bilmesi gereken tek şey "sayfa kaydırıldı mı?" sorusunun cevabıdır. Bu mantık ayrı bir hook olduğu için başka bileşenler de kullanabilir ve header kodu sade kalır.

## Nasıl çalışır? (adım adım)
1. `useState(false)` ile başlangıç değeri: kaydırılmadı.
2. `useEffect` tarayıcıda `scroll` olayını dinlemeye başlar.
3. Her kaydırmada `window.scrollY > threshold` hesaplanır ve state'e yazılır.
4. Bileşen kaldırılınca dinleyici kaldırılır.

## Kod üzerinden açıklama
```ts
window.addEventListener("scroll", handleScroll, { passive: true });
```
`passive: true`: tarayıcıya "bu fonksiyon kaydırmayı engellemeyecek" sözü verilir. Tarayıcı kaydırmayı fonksiyonu beklemeden yapar; mobilde kaydırma takılmaz.

```ts
handleScroll();
```
Dinlemeye başlamadan önce bir kez çalıştırılır. Sayfa yenilendiğinde tarayıcı eski kaydırma konumunu koruyorsa header ilk anda doğru görünür.

**Neden her kaydırmada yeniden render olmuyor?** React, state'e aynı değer (`true` → `true`) yazılınca render etmez. Kaydırma yüzlerce olay üretse de bileşen yalnızca cevap değiştiğinde (üste dönünce veya aşağı inince) yeniden çizilir.

## Kullanılan kavramlar
- **Custom hook:** Tekrar kullanılabilir durum + etki mantığı (`use` ile başlar).
- **Event listener & cleanup**, **Passive event listeners**, **State bail-out**

## Bağlantılı dosyalar
- `src/components/layout/SiteHeader.tsx`
