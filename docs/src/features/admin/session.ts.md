# `src/features/admin/session.ts`

> **Özet:** API'nin oturum çerezinin adı (`"session"`), tek yerde.

## Ne işe yarar?
Çerezi backend koyar (`modules/auth/sessionCookie.ts`). Frontend iki yerde adını bilmek zorunda:
- `serverApi.ts`: sunucuda çizilen admin sayfası çerezi okuyup API'ye iletir.
- `proxy.ts` (`adminGate.ts` üzerinden): çerez yoksa ziyaretçiyi giriş sayfasına yönlendirir.

Çerez `HttpOnly`'dir: sayfadaki JavaScript onu okuyamaz. Next.js'in sunucu tarafı ise gelen isteğin çerezlerini görebilir.

## Bağlantılı dosyalar
- `serverApi.ts`, `adminGate.ts`
