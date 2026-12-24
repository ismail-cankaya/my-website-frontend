# `src/config/securityHeaders.ts`

> **Özet:** Her sayfayla gönderilen güvenlik başlıkları.

## Ne işe yarar?
İçerik yalnızca kendi adresimizden yüklenir, site başka bir sitenin içinde gösterilemez.

## Kullanılan kavramlar
- **Content-Security-Policy:** Tarayıcıya hangi kaynaklara izin verildiğini söyler.

## Dikkat / sık yapılan hatalar
- `unsafe-inline` gereklidir: önceden üretilen sayfalarda Next.js küçük satır içi betikler yazar.
- HSTS, canlı sunucunun (Phase 9) işidir.
