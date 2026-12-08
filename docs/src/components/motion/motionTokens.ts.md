# `src/components/motion/motionTokens.ts`

> **Özet:** JavaScript ile çalışan animasyonların süre ve eğri değerleri. `tokens.css`'teki hareket token'larının JavaScript karşılığı.

## Ne işe yarar?
CSS animasyonları süreyi `var(--duration-reveal)` gibi CSS değişkenlerinden okur. Motion kütüphanesi ise CSS değişkeni okuyamaz, sayı ister. Aynı sayıları her bileşene ayrı ayrı yazmak yerine burada bir kez tanımlanır.

| Sabit | Değer | CSS karşılığı |
|---|---|---|
| `EASE_OUT` | `[0.22, 1, 0.36, 1]` | `--ease-out` |
| `DURATION_REVEAL_SECONDS` | `0.8` | `--duration-reveal` (800ms) |
| `DURATION_COUNT_SECONDS` | `1.4` | sayaçlar (Karar 006) |
| `STAGGER_SECONDS` | `0.08` | `--stagger` (80ms) |

## Kod üzerinden açıklama
```ts
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
```
Dört sayı bir **cubic-bezier** eğrisidir: hızlı başlar, yavaşlayarak durur. `as const` diziyi değiştirilemez yapar ve Motion'ın beklediği "tam 4 sayı" tipine uyar.

## Kullanılan kavramlar
- **Design tokens:** Tasarım kararlarının adlandırılmış değerler olarak tek yerde tutulması.
- **Easing / cubic-bezier**

## Bağlantılı dosyalar
- `src/styles/tokens.css`, `Reveal.tsx`, `CountUp.tsx`

## Dikkat
- `tokens.css`'teki bir hareket değeri değişirse buradaki karşılığı da değişmelidir.
