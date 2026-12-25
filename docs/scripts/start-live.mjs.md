# `scripts/start-live.mjs`

> **Özet:** Canlı sunucuda derlenmiş siteyi açar ve açılışta içerik önbelleğini bir kez boşaltır.

## Ne işe yarar?
`Dockerfile`'ın çalıştırdığı komuttur. Yerelde `npm start` yeterlidir. Phase 9 provasında görüldü: konteyner yeniden oluşturulunca panelde yapılan değişiklikler sitede kayboluyordu.

## Nasıl çalışır? (adım adım)
1. Rastgele bir anahtar üretir ve `next start`'ı bu anahtarla açar.
2. Durdurma sinyallerini siteye iletir; site kapanırsa kendisi de kapanır, Docker yeniden başlatır.
3. API'nin ve sitenin hazır olmasını bekler.
4. `POST /api/refresh` ile önbelleği boşaltır.

## Kullanılan kavramlar
- **Child process:** Bir programın başka bir programı başlatıp yönetmesi.
- **Signal (SIGTERM):** İşletim sisteminin "kapan" isteği.

## Bağlantılı dosyalar
- `src/app/api/refresh/route.ts`: çağrılan uç
- `Dockerfile`: kullanan imaj

## Dikkat / sık yapılan hatalar
- Önce API beklenir: API kapalıyken önbellek boşaltılırsa gösterecek hiçbir şey kalmaz.
