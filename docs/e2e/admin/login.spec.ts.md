# `e2e/admin/login.spec.ts`

> **Özet:** Giriş akışının uçtan uca testleri, gerçek tarayıcı ve gerçek API ile.

| Test | Beklenen |
|---|---|
| çerezsiz `/admin/projects` | `/admin/login?next=%2Fadmin%2Fprojects` |
| yanlış şifre | "E-posta ya da şifre yanlış." uyarısı, şifre alanı boş |
| doğru giriş | `next` adresine dönüş; "Çıkış yap" → giriş sayfası; panel yine girişe yönlendirir |

`getByRole("alert").filter({ hasText })`: Next.js sayfa değişimini ekran okuyuculara duyurmak için kendi `role="alert"` öğesini (route announcer) ekler; uyarı metniyle seçilir.

## Bağlantılı dosyalar
- `signIn.ts`, `src/features/admin/components/LoginForm.tsx`, `src/proxy.ts`
