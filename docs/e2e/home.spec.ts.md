# `e2e/home.spec.ts`

> **Özet:** Ana sayfayı gerçek tarayıcıda (masaüstü ve telefon) test eder: bölümlerin sırası, öne çıkan projeler, sayaçların son değeri ve telefonda yatay taşma olmaması.

## Ne test ediliyor?
| Test | Neyi korur |
|---|---|
| Bölümler sırayla | Beş `h2` başlığı prototipteki sırada ("Son yazılar" Phase 3b'de eklendi). Bölüm silinir ya da yer değiştirirse kırılır. |
| Öne çıkan projeler | "Projeler" listesinde 3 bağlantı var ve ilki `/tr/projeler/gorev-takibi`'ye gider. |
| Son yazılar (Phase 3b) | "Son yazılar" listesinde 3 bağlantı var, aralarında bir haber de var; ilki makaleye gider. |
| Sayaçlar | Rakamlar ekrana girince sayar ve `%99,9`'da durur. |
| Yatay taşma (telefon) | Ana sayfa, proje listesi ve detayı, blog listesi, makale, hakkımızda ve iletişimde sayfa genişliği ekranı aşmaz. |

## Kod üzerinden açıklama
```ts
await expect(headings).toHaveText(["...", "...", "...", "..."]);
```
Bir dizi verilince Playwright eleman sayısını ve sırayı birlikte kontrol eder.

```ts
test.skip(!isMobile, "horizontal overflow is a small-screen problem");
```
`playwright.config.ts`'te iki proje var (desktop, mobile). Bu test yalnızca telefon projesinde çalışır.

```ts
const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
expect(scrollWidth, path).toBeLessThanOrEqual(viewportWidth);
```
Sayfanın kaydırılabilir genişliği ekrandan büyükse bir öğe taşıyordur. İkinci parametre (`path`) hata mesajına hangi sayfanın bozuk olduğunu yazar.

**Phase 3b:** Sayfanın aşağısındaki bağlantılara `clickWhenSettled` ile tıklanır (`helpers.ts`). Doğrudan `click()` yumuşak kaydırmayla yarışıyor ve test ara sıra kalıyordu.

## Kullanılan kavramlar
- **End-to-end (E2E) test**, **Web-first assertions** (Playwright koşul sağlanana kadar bekler)
- **Accessible queries:** Elemanlar rol ve adla bulunur (`getByRole("region", { name: "Rakamlarla biz" })`).

## Bağlantılı dosyalar
- `src/app/[locale]/(navy)/page.tsx`, `src/features/home/components/*`
