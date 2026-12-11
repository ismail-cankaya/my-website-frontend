# `src/features/admin/components/LoginForm.tsx`

> **Özet:** E-posta ve şifre formu. Başarılı girişte API oturum çerezini koyar ve admin gideceği sayfaya geçer; başarısızlıkta anlaşılır bir mesaj gösterilir ve şifre alanı temizlenir.

## Nasıl çalışır? (adım adım)
1. Gönderince buton devre dışı kalır ve "Giriş yapılıyor…" yazar (çift tıklamada iki istek gitmez).
2. `signIn(email, password)` → `POST /api/v1/auth/login` (sitenin kendi adresi; bkz. `browserApi.ts`).
3. Başarı → `router.replace(next)`: geri tuşu giriş sayfasına dönmesin diye `push` değil `replace`.
4. Hata → API kodu bir mesaj anahtarına çevrilir:

| API kodu | Mesaj |
|---|---|
| `INVALID_CREDENTIALS` | E-posta ya da şifre yanlış. |
| `TOO_MANY_REQUESTS` | Çok fazla deneme. Biraz sonra tekrar deneyin. |
| `VALIDATION_ERROR` | E-posta ve şifreyi girin. |
| diğer (ağ, sunucu) | Giriş yapılamadı. Bağlantınızı kontrol edip tekrar deneyin. |

Mesaj alanların üstünde, `role="alert"` ile: ekran okuyucu hemen okur. Şifre temizlenir, e-posta kalır.

## Kod üzerinden açıklama
```tsx
<form className={styles.form} onSubmit={handleSubmit} noValidate>
```
`noValidate`: tarayıcının kendi (dile göre değişen) uyarı balonları yerine API'nin cevabına göre kendi mesajımız gösterilir.

`autoComplete="username"` / `"current-password"`: şifre yöneticileri alanları tanır.

## Kullanılan kavramlar
- **Controlled component** (`value` + `onChange` ile React'in tuttuğu alan), **Client Component**.

## Bağlantılı dosyalar
- `../browserApi.ts`, `LoginPanel.tsx`, `src/components/ui/TextField.tsx`, `src/components/ui/Button.tsx`, `LoginForm.test.tsx`

## Next.js sayfaları saklar (React Activity)
`cacheComponents` açıkken Next.js ziyaret edilen sayfaları kapatmaz, gizler (React **`<Activity>`**); geri dönünce bileşenlerin durumu (`useState`) olduğu gibi gelir. Bu yüzden başarılı girişten sonra da şifre alanı boşaltılır ve buton yeniden kullanılır hâle gelir: çıkış yapınca saklanan giriş sayfası şifreyi göstermez, "Giriş yapılıyor…"da takılı kalmaz.
