# `src/app/admin/login/page.tsx`

> **Özet:** Giriş sayfası (`/admin/login`). Zaten giriş yapmış admin'i doğrudan gideceği sayfaya gönderir; yapmamışsa giriş panelini gösterir.

## Nasıl çalışır? (adım adım)
1. `?next=` okunur ve `safeNextPath` ile güvenli bir panel adresine çevrilir (başka siteye yönlendirme açığına karşı, bkz. `adminGate.ts.md`).
2. `getCurrentAdmin()` API'ye sorar (`/auth/me`). Geçerli oturum varsa → `redirect(nextPath)`.
3. Yoksa `<LoginPanel next={nextPath} />`.
4. API'ye ulaşılamazsa (`catch`) form yine gösterilir; giriş denemesi o zaman anlaşılır bir hata mesajı verir.

## Kod üzerinden açıklama
```tsx
export default function LoginPage(props: LoginPageProps) {
  return (
    <Suspense>
      <LoginContent {...props} />
    </Suspense>
  );
}
```
Sayfa çerez ve adres okuduğu için her istekte çizilir. `cacheComponents` açıkken böyle (dinamik) bir parça `<Suspense>` içinde olmalıdır; Next.js aksi hâlde derlemede uyarır/hata verir. `PageProps<"/admin/login">` Next.js'in ürettiği tiptir; `searchParams` bir `Promise`'tir.

## Kullanılan kavramlar
- **Server Component**, **dinamik render**, **Suspense**, **open redirect** koruması.

## Bağlantılı dosyalar
- `features/admin/components/LoginPanel.tsx`, `LoginForm.tsx`, `features/admin/adminGate.ts`, `features/admin/serverApi.ts`
