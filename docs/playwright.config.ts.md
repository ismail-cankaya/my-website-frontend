# `playwright.config.ts`

> **Özet:** Uçtan uca (E2E) test aracı Playwright'ın sitenin testleri için ayarları. Testler gerçek bir tarayıcıda, sitenin production derlemesi üzerinde, gerçek API ve örnek veriyle, hem masaüstü hem mobil ekranda çalışır.

## Ne işe yarar?
`npm run test:e2e` ile çalışır. Birim testleri parçaları tek tek denerken E2E testleri gerçek kullanıcı gibi davranır: siteyi açar, tıklar, yazar ve sonucu kontrol eder.

## Nasıl çalışır? (adım adım)
1. `webServer` iki sunucuyu **sırayla** açar (Phase 7a): önce yandaki backend reposunda `npm run e2e:serve` (test veritabanı `my_website_e2e` boşaltılır, örnek veriyle doldurulur, API 4100'de açılır), sonra `npm run build && npm run start` ile site 3100'de (`API_URL` test API'sini gösterir). Sıra önemlidir: derleme sayfaların içeriğini API'den okur.
2. Playwright her adres cevap verene kadar bekler (`url`).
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
reuseExistingServer: false,
```
Her koşu veritabanını yeniden doldurur ve siteyi yeniden derler; açık kalmış eski bir sunucu kullanılmaz (3100 ve 4100 boş olmalı).

`--hostname 127.0.0.1` **verilmez**: bu bayrakla dil proxy'sinin yeniden yazdığı adres `localhost`'a gider ve yerelleştirilmiş her adres (`/tr/projeler`) kendine yönlenir (sonsuz 307).

```ts
retries: process.env.CI ? 2 : 0,
```
CI'da ağ gecikmesi gibi geçici sebeplerle düşen test iki kez daha denenir. Yerelde hata hemen görünsün diye tekrar yok.

## Kullanılan kavramlar
- **E2E (End-to-End) test:** Sistemi baştan sona, kullanıcının gözünden test etmek.
- **CI (Continuous Integration):** Her değişiklikte testlerin otomatik çalıştığı sunucu (Phase 9'da kurulacak).

## Bağlantılı dosyalar
- `e2e/*.spec.ts`: testler
- `playwright.admin.config.ts`: panelin ayarı (aynı iki sunucu düzeni)
- Backend: `npm run e2e:serve`, `.env.e2e` (README)

## Dikkat
- Testler production derlemesiyle çalıştığı için ilk çalıştırma derleme süresi kadar (~30 sn) uzun sürer.
- Önkoşullar (README): backend reposu `../my-website-backend`'de, orada `.env.e2e`, PostgreSQL açık.
- Örnek veri (backend `prisma/seed-data`) eski sahte veriyle birebir aynıdır; testlerin beklediği başlıklar ve adresler oradan gelir.

## Admin testleri hariç (Phase 6)
```ts
testIgnore: "admin/**",
```
`e2e/admin/` altındaki panel testleri veritabanını değiştirir ve tek tek çalışmalıdır; bu ayar (yalnızca okuyan site testleri, paralel) onları çalıştırmaz. Onların ayarı `playwright.admin.config.ts`, komutu `npm run test:e2e:admin`.

