# `src/lib/refresh-token.test.ts`

> **Özet:** `refresh-token.ts`'in testleri: doğru anahtar kabul, yanlış, uzun ve eksik anahtar ret; anahtar tanımlı değilse herkes ret.

## Ne işe yarar?
Boş anahtarla açılan bir sitede `Bearer ` ya da `Bearer undefined` göndererek içeri girilemediğini de garanti eder.

## Kullanılan kavramlar
- **vi.stubEnv:** Ortam değişkenini yalnızca o test için değiştirir; `unstubAllEnvs` geri alır.
