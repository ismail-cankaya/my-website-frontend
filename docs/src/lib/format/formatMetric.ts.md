# `src/lib/format/formatMetric.ts`

> **Özet:** Bir sayıyı dile uygun biçimde yazar: Türkçede `%99,9` ve `1.200`, İngilizcede `99.9%` ve `1,200`. Sayaçlar ve sonuç rakamları bunu kullanır.

## Ne işe yarar?
Türkçede yüzde işareti sayının önüne gelir ve ondalık ayırıcı virgüldür. İngilizcede ikisi de terstir. Bunu her bileşende elle yazmak yerine tarayıcıların ve Node.js'in içinde hazır bulunan **Intl.NumberFormat** kullanılır.

## Nasıl çalışır? (adım adım)
1. `format` alanı üç değerden biridir: `"number"` (düz sayı), `"percent"` (yüzde), `"multiplier"` (kat, `3×`).
2. `decimals` virgülden sonra kaç basamak yazılacağıdır (varsayılan 0).
3. Yüzde için Intl'in yüzde biçimi kullanılır. Intl yüzdeyi 0–1 arası bekler, bu yüzden sayı 100'e bölünür: `99.9 / 100 = 0.999` → `%99,9`.
4. Kat biçiminde sayı yazılır ve sonuna `×` eklenir.

## Kod üzerinden açıklama
```ts
const digits = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
```
En az ve en çok basamak aynı verildiğinde, sayaç saydığı sırada da rakam genişliği sabit kalır (`47,3` → `47,4`). Sayı titremez.

```ts
{ locale, format = "number", decimals = 0 }: MetricFormatOptions
```
**Destructuring with default values:** Seçenekler nesnesinden alanlar çıkarılır; verilmeyenler varsayılan değeri alır.

## Kullanılan kavramlar
- **Internationalization (i18n), Intl API**
- **Pure function (saf fonksiyon):** Aynı girdiye her zaman aynı çıktıyı verir, dışarıda bir şey değiştirmez. Test etmesi kolaydır.

## Bağlantılı dosyalar
- `src/components/motion/CountUp.tsx`: her karede bu fonksiyonla yazar
- `src/features/projects/types.ts`: `MetricFormat` tipini kullanır
- `formatMetric.test.ts`: testleri

## Dikkat
- Yüzde değerleri veride 0–100 arası yazılır (`99.9`), 0–1 arası değil.
