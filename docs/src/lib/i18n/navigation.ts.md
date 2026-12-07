# `src/lib/i18n/navigation.ts`

> **Özet:** Next.js'in `Link`, `useRouter`, `usePathname` gibi gezinme araçlarının dili otomatik ekleyen versiyonlarını üretir. Sitede gezinme için hep bu dosyadaki araçlar kullanılır.

## Ne işe yarar?
Bileşen içinde `<Link href="/projects">` yazdığımızda adres kendiliğinden `/tr/projects` veya `/en/projects` olur. Bileşenlerin hangi dilde olduklarını bilmesi gerekmez.

## Kod üzerinden açıklama
```ts
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
```
`createNavigation` bir **factory (fabrika) fonksiyonudur**: dil ayarlarını alır, bu ayarlara göre çalışan araçları üretip geri verir. Süslü parantezli sözdizimine **destructuring** denir; dönen nesnenin alanlarını ayrı ayrı değişkenlere açar.

- `usePathname()` → dil ön eki olmadan yol döner: `/tr/projects` için `/projects`. Dil değiştirici bunu kullanır.
- `Link` + `locale` prop'u → aynı sayfanın başka dildeki adresi.

## Kullanılan kavramlar
- **Factory function**, **Destructuring**
- **Adapter:** Next.js araçlarını projemizin dil kurallarına uyarlayan katman.

## Bağlantılı dosyalar
- `src/components/ui/Button.tsx`, `Logo.tsx`, `SiteHeader.tsx`, `LanguageSwitcher.tsx`

## Dikkat
- Sitede `next/link`'ten doğrudan `Link` import edilmemelidir, yoksa dil ön eki kaybolur. Her zaman `@/lib/i18n/navigation` kullanılır.
