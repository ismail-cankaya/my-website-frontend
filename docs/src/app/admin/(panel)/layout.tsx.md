# `src/app/admin/(panel)/layout.tsx`

> **Özet:** Giriş sayfası dışındaki bütün panel sayfalarının düzeni: API'ye "kim giriş yaptı?" diye sorar, yoksa giriş sayfasına gönderir, varsa sayfayı soldaki menüyle (`AdminShell`) çizer.

## Ne işe yarar?
`(panel)` bir **route group**'tur: parantezli klasör adı adrese yansımaz (`/admin/projects`, `/admin/(panel)/projects` değil). Grubun amacı, giriş sayfasını menülü düzenin dışında bırakmak.

`proxy.ts` çerezi olmayanı zaten giriş sayfasına yollar; bu layout çerezi olan ama oturumu **geçersiz** (süresi dolmuş, sahte) olanı yakalar: `getCurrentAdmin()` `null` → `redirect("/admin/login")`.

## Kod üzerinden açıklama
```tsx
async function SignedInShell({ children }: { children: ReactNode }) {
  const admin = await getCurrentAdmin();
  if (!admin) redirect(LOGIN_PATH);
  return <AdminShell admin={admin}>{children}</AdminShell>;
}
```
Oturum bilgisi her istekte çerezden okunduğu için bu parça dinamiktir ve `<Suspense>` içinde durur (`cacheComponents`).

## Phase 7c
Okunmamış mesaj sayısını menüye verir.

## Kullanılan kavramlar
- **Route group**, **Server Component**, **Suspense**.

## Bağlantılı dosyalar
- `features/admin/components/AdminShell.tsx`, `features/admin/serverApi.ts`, `src/proxy.ts`
