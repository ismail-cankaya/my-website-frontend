# `playwright.admin.config.ts`

> **Özet:** Admin panelinin uçtan uca testlerinin ayarı: testler **gerçek API ve gerçek veritabanıyla** çalışır. Komut: `npm run test:e2e:admin`.

## Ne işe yarar?
Panel API olmadan hiçbir şey yapamaz (giriş, kaydetme, yayınlama). Bu ayar testten önce iki sunucuyu **sırayla** açar (derleme sitenin içeriğini API'den okur; Phase 7a'dan beri sitenin ayarı `playwright.config.ts` de aynı düzende):

| Sunucu | Komut | Adres |
|---|---|---|
| API | `npm --prefix ../my-website-backend run e2e:serve` (veritabanını boşaltır, örnek içerik ve test admin'i ekler, API'yi açar) | `127.0.0.1:4100` |
| Site | `npm run build && npm run start` (`API_URL=http://127.0.0.1:4100` ile) | `127.0.0.1:3200` |

## Nasıl çalışır?
- `workers: 1`, `fullyParallel: false`: bütün testler aynı veritabanını değiştirir; aynı anda çalışırlarsa birbirini bozar.
- Yalnızca masaüstü Chrome: panel masaüstü için tasarlandı.
- `reuseExistingServer: false`: her koşu temiz bir veritabanıyla başlar.
- `env: { API_URL }`: Next.js'in `/api/v1` yönlendirmesi (rewrite) derleme sırasında yazılır; adres hem `build`'e hem `start`'a verilir.

## Önkoşullar
- Backend reposu bu reponun yanında: `../my-website-backend`.
- Orada `.env.e2e` (`.env.e2e.example`'dan kopya) ve açık PostgreSQL (`npm run db:up`).
- `my_website_e2e` veritabanı (yeni Docker volume'larında kendiliğinden; eskisinde bir kez `createdb`, bkz. backend README).
- 3200 ve 4100 portları boş.

## Bağlantılı dosyalar
- `e2e/admin/*`, `playwright.config.ts` (`testIgnore: "admin/**"`), backend `test/e2e/prepareE2eDatabase.ts`

`--hostname 127.0.0.1` verilmez: bu bayrakla dil proxy'sinin yeniden yazdığı adres `localhost`'a gider ve `/tr/projeler` gibi yerelleştirilmiş adresler kendine yönlenir. Panel testleri yayınlanan içeriği sitede de açtığı için (Phase 7a) bu önemlidir.
