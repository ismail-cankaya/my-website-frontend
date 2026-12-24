# `e2e/reduced-motion.spec.ts`

> **Özet:** "Hareketi azalt" tercihi açık bir kullanıcı için içeriğin animasyonsuz, anında ve tam görünür olduğunu doğrular: başlık, sayılar ve aydınlanan metin.

## Ne işe yarar?
Karar 006'nın zorunlu kuralı: hareket hassasiyeti olan kullanıcılar için bütün animasyonlar kapanır. Bu test, kuralın ileride yanlışlıkla bozulmasını engeller (**regression test**).

## Kod üzerinden açıklama
```ts
test.use({ reducedMotion: "reduce" });
```
Playwright tarayıcıya "kullanıcı işletim sisteminde hareketi azalttı" bilgisini verir; CSS'teki `@media (prefers-reduced-motion: reduce)` ve Motion'ın `useReducedMotion` hook'u devreye girer.

```ts
const transform = await firstLine.evaluate((element) => getComputedStyle(element).transform);
expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(transform);
```
Başlık satırı zaten son konumundadır: `none` veya **birim matris**.

```ts
await expect(stats.locator("[aria-hidden='true']").last()).toHaveText("%99,9");
await expect(statement).toHaveCSS("opacity", "1");
```
**Phase 3a:** Sayaç 0'dan saymaz, doğrudan son değeri gösterir; ifade metni sönük değil, tamamen görünürdür.

```ts
expect(sectionHeight).toBeLessThan(viewportHeight * 3);
await expect(section.locator("ul[inert]").first()).toBeHidden();
```
**Film şeridi (2026-12-09):** Hareket azaltıldığında bölüm ekrana sabitlenmez. Sabitlenseydi 380vh yüksekliğinde olurdu; sabitlenmediğinde yalnızca içeriği kadar uzundur. Tekrar eden kopyalar da gizlenir ve her proje bir kez görünür.

```ts
const misplaced = await page.locator("[data-motion]").evaluateAll((elements) =>
  elements.map((element) => getComputedStyle(element))
    .filter((style) => style.opacity !== "1" || style.transform !== "none").length,
);
expect(misplaced, path).toBe(0);
```
Sayfadaki **bütün** hareketli elementler tek seferde kontrol edilir: hiçbiri saydam ya da kaymış kalmamalı. Bu test Phase 3a'da bulunan bir hatayı korur: sunucunun yazdığı `opacity: 0` hareketi azaltan kullanıcılarda kalıyor ve içerik görünmüyordu (`src/components/motion/Reveal.tsx.md`). Phase 3b'de kontrol edilen sayfalara makale ve hakkımızda eklendi. Makaledeki okuma çizgisi bilerek `data-motion` taşımaz (`ReadingProgress.tsx.md`), bu yüzden bu kontrole girmez. Not: Playwright'ın `toBeVisible()` kontrolü `opacity: 0` olan elementi **görünür** sayar; bu yüzden hesaplanmış stil doğrudan okunur.

## Phase 7c
Rakamlar artık yayındaki içerikten sayılır; test son rakamın (örnek içerikteki blog yazısı sayısı) doğru yazıldığını denetler.

## Phase 7d–7e: kişisel site
Beklenen metin ve hakkımda adresi güncellendi.

## Kullanılan kavramlar
- **Regression test**, **Media feature emulation**, **Computed style**

## Bağlantılı dosyalar
- `src/styles/globals.css`, `src/components/motion/LineReveal.module.css`
- `src/components/motion/CountUp.tsx`, `WordHighlight.tsx`
