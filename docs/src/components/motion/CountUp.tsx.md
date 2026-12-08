# `src/components/motion/CountUp.tsx`

> **Özet:** Bir sayıyı, ekrana ilk girdiğinde 0'dan son değerine kadar 1,4 saniyede saydırır. Sayı dile uygun biçimde yazılır (`%99,9` / `99.9%`).

## Nasıl çalışır? (adım adım)
1. Sunucu HTML'e **son değeri** yazar. JavaScript yüklenmese de, hareket azaltılmış olsa da doğru sayı görünür.
2. Tarayıcıda, sayı henüz ekranda değilse metin `0` yapılır ve beklenir.
3. `useInView` sayının %60'ı ekrana girdiğinde `true` olur (`once: true`, bir kez).
4. Motion'ın `animate(0, value)` fonksiyonu her karede ara değeri verir; `onUpdate` bunu `formatMetric` ile yazıp elementin metnine koyar.
5. Bileşen ekrandan kalkarsa (`return () => controls.stop()`) animasyon durdurulur.

## Kod üzerinden açıklama
```tsx
<span ref={numberRef} aria-hidden="true">{finalText}</span>
<span className="visually-hidden">{finalText}</span>
```
İki kopya var: görünen kopya sayarken ekran okuyucudan gizlenir (`aria-hidden`), gizli kopya her zaman son değeri taşır. Yoksa ekran okuyucu "0, 3, 12, 27..." diye okuyabilirdi.

```ts
onUpdate: show,
function show(current: number) {
  if (element) element.textContent = formatMetric(current, { locale, format, decimals });
}
```
Metin **React state'i olmadan**, doğrudan DOM'a yazılır. State kullanılsaydı bileşen saniyede 60 kez yeniden render edilirdi. Bu yaklaşıma **imperative update** (emir kipinde güncelleme) denir; Motion'ın önerdiği yöntemdir.

```ts
useEffect(() => { ... }, [isInView, prefersReducedMotion, value, locale, format, decimals]);
```
**Dependency array:** Bu değerlerden biri değişirse efekt yeniden çalışır. En önemlisi `isInView`'in `false → true` geçişidir.

## Kullanılan kavramlar
- **IntersectionObserver** (`useInView` arkada bunu kullanır)
- **Progressive enhancement:** Doğru değer önce sunucudan gelir, sayma bir süstür.
- **Imperative DOM update, Effect cleanup**
- **Erişilebilirlik:** `aria-hidden`, `visually-hidden`

## Bağlantılı dosyalar
- `src/lib/format/formatMetric.ts`, `motionTokens.ts`
- `src/components/ui/StatList.tsx`: kullanan yer
- `CountUp.test.tsx`, `e2e/home.spec.ts`, `e2e/reduced-motion.spec.ts`

## Dikkat
- Sayfanın ilk ekranındaki bir sayıda son değer bir an görünüp 0'a döner. Bu yüzden CountUp yalnızca ilk ekranın altında kullanılır.
