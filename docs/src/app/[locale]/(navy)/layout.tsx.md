# `src/app/[locale]/(navy)/layout.tsx`

> **Özet:** Lacivert temalı sayfaların ortak layout'u. Bu klasördeki her sayfa (ana sayfa, projeler, hakkımızda, iletişim, yazı listeleri) lacivert zeminle ve header/footer ile açılır.

## Ne işe yarar?
Parantezli klasör adı `(navy)` bir **Route Group**'tur: klasör adresi **etkilemez**. `app/[locale]/(navy)/about/page.tsx` dosyasının adresi `/tr/about` olur, `/tr/navy/about` değil. Route group'un amacı, sayfaları ortak bir layout altında toplamaktır.

Karar 005'teki tema kuralı böylece **dosya yapısının kendisi** olur: yeni bir tanıtım sayfası `(navy)` klasörüne konduğu anda lacivert olur. Tema seçmeyi unutmak mümkün değildir.

## Kod üzerinden açıklama
```tsx
export default function NavyLayout({ children }: { children: ReactNode }) {
  return <PageShell theme="navy">{children}</PageShell>;
}
```
Layout yalnızca bir satır: çerçeve ve tema `PageShell`'de. Layout sayfalar arasında korunur; header, sayfa değişince yeniden oluşturulmaz (menü durumu ve kaydırma dinleyicisi korunur).

## Phase 7d–7e: kişisel site
`PageShell` yerine `SiteFrame` kullanılır.

## Kullanılan kavramlar
- **Route Groups**, **Nested layouts**, **Convention over configuration**

## Bağlantılı dosyalar
- `src/components/layout/PageShell.tsx`, `template.tsx`, `(sand)/layout.tsx`
- `my-website-docs/decisions/005-page-themes.md`
