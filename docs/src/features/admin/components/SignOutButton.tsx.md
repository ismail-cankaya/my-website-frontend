# `src/features/admin/components/SignOutButton.tsx`

> **Özet:** "Çıkış yap" düğmesi: oturumu kapatır (`POST /api/v1/auth/logout`, API çerezi siler) ve giriş sayfasını açar.

## Nasıl çalışır?
1. Tıklanınca düğme devre dışı kalır.
2. `signOut()` çağrılır; hata olsa bile (`.catch(() => undefined)`) admin giriş sayfasına gönderilir. Tekrar denenecek bir şey yok: sunucu ulaşılamıyorsa oturum zaten kullanılamıyor.
3. `router.replace(LOGIN_PATH)`: geri tuşu panele dönmesin.

## Bağlantılı dosyalar
- `../browserApi.ts`, `../adminGate.ts`, `AdminShell.tsx`

## Next.js sayfaları saklar (React Activity)
`cacheComponents` açıkken Next.js ziyaret edilen sayfaları kapatmaz, gizler (React **`<Activity>`**); geri dönünce bileşenlerin durumu (`useState`) olduğu gibi gelir. Bu yüzden buton, giriş sayfasına geçtikten sonra yeniden kullanılır hâle gelir; tekrar giriş yapılınca saklanan panelde devre dışı kalmaz.
