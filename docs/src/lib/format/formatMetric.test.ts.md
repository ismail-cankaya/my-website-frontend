# `src/lib/format/formatMetric.test.ts`

> **Özet:** `formatMetric`'in iki dilde doğru yazdığını kontrol eden birim testleri.

## Ne test ediliyor?
| Test | Beklenen |
|---|---|
| Türkçe yüzde | `99.9` → `%99,9` |
| İngilizce yüzde | `99.9` → `99.9%` |
| Binlik ayırıcı | `1200` → `1.200` (tr), `1,200` (en) |
| Kat | `3` → `3×` |
| Yuvarlama | `47.6` → `48` (sayaç ara değerleri tam sayı yazılır) |

## Kullanılan kavramlar
- **Unit test:** Tek bir fonksiyonu, dünyanın geri kalanından bağımsız test etmek.
- **Arrange–Act–Assert:** Burada her test tek satırlık "çağır ve karşılaştır" kalıbındadır.

## Bağlantılı dosyalar
- `formatMetric.ts`

## Dikkat
- Testler Node.js'in tam Intl desteğine (ICU) güvenir. Node 24'te varsayılan olarak vardır.
