# `src/lib/format/formatDate.test.ts`

> **Özet:** Tarihin Türkçe ve İngilizce biçimlerini ve ay başı gününün kaymadığını test eder.

## Ne test ediliyor?
1. Türkçe: `4 Aralık 2026` (Türkçe ay adı, gün-ay-yıl sırası).
2. İngilizce: `December 4, 2026` (ay-gün-yıl sırası, virgül).
3. `2026-11-01` → `November 1, 2026`: saat dilimi hatası olsaydı bu tarih bir önceki aya (31 Ekim) kayardı. Ay başı, bu hatayı en kolay yakalayan **uç durumdur**.

## Kullanılan kavramlar
- **Unit test**, **Edge case**, **Regression guard**

## Bağlantılı dosyalar
- `formatDate.ts`
