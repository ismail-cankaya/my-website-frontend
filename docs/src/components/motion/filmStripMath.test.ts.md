# `src/components/motion/filmStripMath.test.ts`

> **Özet:** `getActiveIndex` fonksiyonunun birim testleri: ilk proje, eşit dilimler, tam son, aralık dışı değerler ve boş liste.

## Ne test ediliyor?
| Test | Neyi korur |
|---|---|
| İlk projeden başlar | İlerleme 0 → sıra 0 |
| Eşit dilimler | 4 projede sınırlar: 0.24 → 0, 0.25 → 1, 0.6 → 2, 0.99 → 3 |
| Tam son | İlerleme 1 olduğunda olmayan 4. sıraya değil, son projeye (3) gider |
| Aralık dışı | -0.2 → 0, 1.3 → 3. Lenis'in yumuşak kaydırması kısa süreliğine sınırı aşabilir. |
| Boş liste | 0 döner, hata vermez |

## Kod üzerinden açıklama
```ts
expect(getActiveIndex(0.25, 4)).toBe(1);
```
Sınır değerler (**boundary values**) bilerek seçildi. Hatalar çoğunlukla dilimin tam kenarında çıkar.

## Kullanılan kavramlar
- **Unit test** (Vitest), **Boundary value analysis**, **Test-driven development** (test koddan önce yazıldı)

## Bağlantılı dosyalar
- `filmStripMath.ts`
