# `src/components/motion/filmStripMath.ts`

> **Özet:** Kaydırma ilerlemesini (0 ile 1 arası) "kaçıncı projedeyiz" sırasına çeviren tek bir saf fonksiyon. Film şeridindeki "02 / 04" sayacı bunu kullanır.

## Ne işe yarar?
Hesap React'ten ve tarayıcıdan bağımsız olduğu için ayrı bir dosyada durur ve birim testiyle kolayca denenir (`filmStripMath.test.ts`).

## Nasıl çalışır? (adım adım)
1. Her proje kaydırmanın eşit bir dilimini alır. 4 projede dilimler 0–0.25, 0.25–0.5, 0.5–0.75 ve 0.75–1'dir.
2. `Math.floor(progress * count)` ilerlemenin hangi dilime düştüğünü bulur: 0.6 × 4 = 2.4 → 2 (üçüncü proje).
3. Sonuç 0 ile `count - 1` arasında tutulur (**clamp**). Tam sonda ilerleme 1 olduğunda 1 × 4 = 4 çıkar, bu da olmayan beşinci projeye denk gelir. Sınırlama onu son projede tutar.

## Kod üzerinden açıklama
```ts
if (count <= 0) return 0;
```
**Guard clause:** Liste boşsa hesaba hiç girilmez.

## Kullanılan kavramlar
- **Pure function:** Aynı girdiye her zaman aynı çıktı; dışarıdaki hiçbir şeyi değiştirmez.
- **Clamp:** Bir sayıyı bir aralığın içinde tutmak.

## Bağlantılı dosyalar
- `FilmStrip.tsx`, `filmStripMath.test.ts`
