# `src/features/contact/deliver.ts`

> **Özet:** Geçerli bir mesajı backend’e teslim eder.

## Ne işe yarar?
`POST /api/v1/contact` isteğini Next.js sunucusu gönderir; tarayıcı API’yi doğrudan çağırmaz, bu yüzden form JavaScript olmadan da çalışır.

## Nasıl çalışır? (adım adım)
1. Ziyaretçinin IP adresi `X-Forwarded-For` ile iletilir; hız sınırı böylece kişi başına çalışır.
2. Sonuç üç türlüdür: `sent`, `tooMany` (sınır aşıldı), `failed` (API yanıt vermedi ya da hata verdi).

## Bağlantılı dosyalar
- `src/features/contact/actions.ts`: çağıran

## Dikkat / sık yapılan hatalar
- Teslim edilemeyen mesaj asla "gönderildi" diye gösterilmez.
