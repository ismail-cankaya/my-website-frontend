# `e2e/home.spec.ts`

> **Özet:** Ana sayfayı gerçek tarayıcıda (masaüstü ve telefon) test eder: bölümlerin sırası, öne çıkan projeler, sayaçların son değeri ve telefonda yatay taşma olmaması.

## Ne test ediliyor?
| Test | Neyi korur |
|---|---|
| Bölümler sırayla | Beş `h2` başlığı prototipteki sırada ("Son yazılar" Phase 3b'de eklendi). Bölüm silinir ya da yer değiştirirse kırılır. |
| Film şeridi: her proje bir kez | "Geliştirdiğimiz projeler" listesinde 4 bağlantı var; ilki `/tr/projeler/gorev-takibi`'ye gider. Tekrar eden kopyalar `inert` olduğu için sayılmaz. |
| Film şeridi: ters yönde akış (masaüstü) | Bölümde aşağı kaydırınca sol sütun yukarı (y azalır), sağ sütun aşağı (y artar) kayar. |
| Film şeridi: klavye (masaüstü) | Dört proje kutusuna sırayla odaklanılır. Her seferinde sabitlenmiş kutunun içi kaymamış olmalı (`scrollTop` 0) ve odaklanan kutu ekranda görünmeli. 2026-12-09 denetiminde bulunan hatanın regresyon testi. |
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

```ts
page.getByRole("list", { name: "Projeler", exact: true });
```
Playwright adları varsayılan olarak **büyük/küçük harf duyarsız ve parça** olarak eşler. `exact: true` olmadan "Projeler" araması "Geliştirdiğimiz projeler" listesini de bulur ve test 3 yerine 7 bağlantı sayardı.

```ts
const columnOffsets = () => section.locator("[data-motion]:has(ul)").evaluateAll((columns) =>
  columns.map((column) => new DOMMatrix(getComputedStyle(column).transform).m42));
```
Sütunların dikey kayması hesaplanmış `transform` değerinden okunur. **`DOMMatrix`** bu değeri sayılara ayırır; `m42` dikey kaymadır (piksel). Ardından `expect.poll` değer değişene kadar tekrar dener, çünkü Motion yeni değeri bir sonraki karede yazar.

```ts
const pin = page.locator("section").filter({ has: strip }).locator("[data-pin]");
expect(await pin.evaluate((element) => element.scrollTop)).toBe(0);
```
Sabitlenmiş kutu `data-pin` ile bulunur (CSS Modules sınıf adları derlemede değiştiği için sınıfla aranmaz). `scrollTop` 0'dan büyükse kutu içeriden kaymış demektir.

**Phase 3b:** Sayfanın aşağısındaki bağlantılara `clickWhenSettled` ile tıklanır (`helpers.ts`). Doğrudan `click()` yumuşak kaydırmayla yarışıyor ve test ara sıra kalıyordu.

## Phase 7c
Rakamlar artık yayındaki içerikten sayılır; test son rakamın (örnek içerikteki blog yazısı sayısı) doğru yazıldığını denetler.

## Phase 7d–7e: kişisel site
Bölüm başlıkları kişisel metinlere göre güncellendi.

## Kullanılan kavramlar
- **End-to-end (E2E) test**, **Web-first assertions** (Playwright koşul sağlanana kadar bekler)
- **Polling assertion (`expect.poll`)**, **DOMMatrix**, **Regression test** (düzeltilen bir hatanın geri gelmesini yakalar)
- **Accessible queries:** Elemanlar rol ve adla bulunur (`getByRole("region", { name: "Rakamlarla biz" })`).

## Bağlantılı dosyalar
- `src/app/[locale]/(navy)/page.tsx`, `src/features/home/components/*`
