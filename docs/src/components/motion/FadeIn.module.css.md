# `src/components/motion/FadeIn.module.css`

> **Özet:** Belirme animasyonu: 16px aşağıdan, saydamdan görünüre, 900ms.

## Kod üzerinden açıklama
```css
.fadeIn {
  animation: fade-in 900ms var(--ease-out) both;
  animation-delay: var(--fade-delay, 0ms);
}
```
`var(--fade-delay, 0ms)`: değişken tanımlı değilse yedek değer `0ms` kullanılır. CSS değişkenlerinin ikinci parametresi **fallback** değeridir.

```css
@keyframes fade-in {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: none; }
}
```
Yalnızca `opacity` ve `transform` değişir: akıcı ve sayfa düzenini etkilemeyen animasyon.

## Bağlantılı dosyalar
- `FadeIn.tsx`, `src/styles/globals.css` (hareket azaltma)
