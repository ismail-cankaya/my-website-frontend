# `src/features/admin/components/LoginForm.test.tsx`

> **Özet:** Giriş formunun davranış testleri: başarıda doğru sayfaya geçer, yanlış şifrede mesaj gösterir ve şifreyi temizler, gönderirken buton devre dışıdır.

## Nasıl çalışır?
- `next-intl` taklidi her metin yerine **anahtarını** döndürür (`"errors.invalidCredentials"`): test, hangi mesajın seçildiğini dilden bağımsız sınar. Alanlar da etiketleriyle (`"email"`, `"password"`) bulunur.
- `next/navigation` taklidi `router.replace`'i yakalar.
- `browserApi.signIn` taklit edilir: başarı, `ApiError(401, "INVALID_CREDENTIALS")` ya da hiç bitmeyen bir söz (gönderilirken hâli).
- `@/lib/i18n/navigation` taklidi: `Button.tsx`, sitenin dil bilen `Link`'ini kullanan `ButtonLink`'i de dışa açar; test ortamında o modül yüklenmesin diye.

| Test | Beklenen |
|---|---|
| başarılı giriş | `signIn("a@b.c", "pw")`, `router.replace("/admin/projects/abc")` |
| yanlış şifre | `role="alert"`'te `errors.invalidCredentials`; şifre boş, e-posta duruyor; yönlendirme yok |
| gönderiliyor | "submitting" yazan buton devre dışı |
| başarılı giriş sonrası | şifre boş, buton yeniden kullanılır |

## Kullanılan kavramlar
- **Testing Library**: kullanıcının gördüğü şeylerle (etiket, rol) bileşeni bulmak; `userEvent` ile gerçek yazma/tıklama.
- **Module mock** (`vi.mock`).

## Bağlantılı dosyalar
- `LoginForm.tsx`
