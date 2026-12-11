# `playwright.config.ts`

> **Özet:** Uçtan uca (E2E) test aracı Playwright'ın ayarları. Testler gerçek bir tarayıcıda, sitenin production derlemesi üzerinde, hem masaüstü hem mobil ekranda çalışır.

## Ne işe yarar?
`npm run test:e2e` ile çalışır. Birim testleri parçaları tek tek denerken E2E testleri gerçek kullanıcı gibi davranır: siteyi açar, tıklar, yazar ve sonucu kontrol eder.

## Nasıl çalışır? (adım adım)
1. `webServer`: testlerden önce `npm run build && npm run start` ile site 3100 portunda başlatılır.
2. Playwright adres cevap verene kadar bekler (`url`).
3. Her test iki "proje"de çalışır: `desktop` (Chrome) ve `mobile` (Pixel 7 ekranı).
4. Testler bitince sunucu kapatılır.

## Kod üzerinden açıklama
```ts
projects: [
  { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  { name: "mobile", use: { ...devices["Pixel 7"] } },
],
```
`devices` hazır cihaz profilleridir (ekran boyutu, dokunmatik, kullanıcı ajanı). Aynı test iki kez çalışır, böylece mobil menü gibi ekrana göre değişen davranışlar da denenir.

```ts
reuseExistingServer: !process.env.CI,
```
Bilgisayarında 3100 portunda zaten bir sunucu çalışıyorsa onu kullanır, yeniden derlemez. CI'da (otomatik test sunucusu) ise her zaman temiz derleme yapılır.

```ts
retries: process.env.CI ? 2 : 0,
```
CI'da ağ gecikmesi gibi geçici sebeplerle düşen test iki kez daha denenir. Yerelde hata hemen görünsün diye tekrar yok.

## Kullanılan kavramlar
- **E2E (End-to-End) test:** Sistemi baştan sona, kullanıcının gözünden test etmek.
- **CI (Continuous Integration):** Her değişiklikte testlerin otomatik çalıştığı sunucu (Phase 9'da kurulacak).

## Bağlantılı dosyalar
- `e2e/*.spec.ts`: testler

## Dikkat
- Testler production derlemesiyle çalıştığı için ilk çalıştırma derleme süresi kadar (~30 sn) uzun sürer.

## Admin testleri hariç (Phase 6)
```ts
testIgnore: "admin/**",
```
`e2e/admin/` altındaki panel testleri gerçek API ister; bu ayar (sahte veriyle site) onları çalıştırmaz. Onların ayarı `playwright.admin.config.ts`, komutu `npm run test:e2e:admin`.

