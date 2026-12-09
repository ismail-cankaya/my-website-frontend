# `e2e/helpers.ts`

> **Özet:** Uçtan uca testlerin ortak yardımcısı: sayfanın aşağısındaki bir elemente, yumuşak kaydırma durduktan sonra güvenle tıklar.

## Ne işe yarar?
Phase 3b'de ana sayfa uzayınca iki test **ara sıra** kalmaya başladı (183 çalıştırmada birkaç kez): sayfanın aşağısındaki bir karta tıklanıyor ama sayfa değişmiyordu. Ara sıra geçen, ara sıra kalan teste **flaky test** denir; böyle bir test kırmızı yandığında kimse ona inanmaz, gerçek hatalar gözden kaçar.

**Kök neden:** Playwright tıklamadan önce elementi görünür alana anında kaydırır. Site ise Lenis ile yumuşak kaydırma kullanır; Lenis o anda hâlâ kayıyor olabilir ve sayfayı fare imlecinin altından kaydırır. Tıklama boş bir yere düşer. Uygulamada bir hata yok; bu, testin zamanlamasıyla ilgili bir **yarış durumu** (race condition).

## Kod üzerinden açıklama
```ts
export async function clickWhenSettled(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  await expect(target.page().locator("html")).not.toHaveClass(/lenis-scrolling/);
  await expect(target).toBeInViewport();
  await target.click();
}
```
1. Önce element görünür alana kaydırılır.
2. Lenis kayarken `<html>` elementine `lenis-scrolling` sınıfını ekler. Bu sınıf kalkana kadar beklenir; `expect` kendiliğinden tekrar dener (**auto-retrying assertion**), sabit bir `sleep` gerekmez.
3. Element gerçekten ekranda mı, kontrol edilir; sonra tıklanır.

Sabit bekleme (`waitForTimeout(500)`) yerine **koşul beklenir**: yavaş makinede yetmeyen, hızlı makinede boşa beklenen bir süre yoktur.

## Kullanılan kavramlar
- **Flaky test**, **Race condition (yarış durumu)**, **Auto-retrying assertions**, **Koşula bağlı bekleme (sabit uyku yerine)**

## Bağlantılı dosyalar
- `home.spec.ts` (kullanır), `src/components/motion/SmoothScroll.tsx` (Lenis)
