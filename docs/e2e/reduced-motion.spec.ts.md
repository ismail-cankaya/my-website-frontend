# `e2e/reduced-motion.spec.ts`

> **Özet:** "Hareketi azalt" tercihi açık bir kullanıcı için başlığın animasyonsuz, anında ve tam görünür olduğunu doğrular.

## Ne işe yarar?
Karar 006'nın zorunlu kuralı: hareket hassasiyeti olan kullanıcılar için bütün animasyonlar kapanır. Bu test, kuralın ileride yanlışlıkla bozulmasını engeller (**regression test**).

## Kod üzerinden açıklama
```ts
test.use({ reducedMotion: "reduce" });
```
Playwright tarayıcıya "kullanıcı işletim sisteminde hareketi azalttı" bilgisini verir; CSS'teki `@media (prefers-reduced-motion: reduce)` devreye girer.

```ts
const transform = await firstLine.evaluate((element) => getComputedStyle(element).transform);
expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(transform);
```
Başlık satırının o anki `transform` değeri okunur. Animasyon kapalıysa satır zaten son konumundadır: `none` veya **birim matris** (hiç kaydırma yok). Animasyon çalışsaydı ilk anda `translateY(110%)` olurdu ve test kırılırdı.

## Kullanılan kavramlar
- **Regression test**, **Media feature emulation**, **Computed style**

## Bağlantılı dosyalar
- `src/styles/globals.css`, `src/components/motion/LineReveal.module.css`
