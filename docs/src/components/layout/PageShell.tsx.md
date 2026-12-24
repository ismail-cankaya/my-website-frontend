# `src/components/layout/PageShell.tsx`

> **Özet:** Her sayfanın ortak çerçevesi: "İçeriğe geç" bağlantısı, header, ana içerik alanı ve footer. Sayfanın temasını (lacivert/kum) da tek yerde belirler.

## Ne işe yarar?
Route gruplarının layout dosyaları (`(navy)/layout.tsx`, `(sand)/layout.tsx`) yalnızca `<PageShell theme="...">` çağırır. Böylece çerçeve bir kez yazılır, tema da tek bir prop'la seçilir. Karar 005'teki "bir sayfada tek zemin" kuralı burada uygulanır: tema sayfanın en dış kutusuna bir kez yazılır.

## Nasıl çalışır? (adım adım)
1. Sunucuda "navigation" metinleri alınır (skip link için).
2. En dış `div`'e `data-theme` yazılır; `themes.css` renkleri buna göre bağlar.
3. Sırasıyla skip link, `SiteHeader`, `<main>` ve `SiteFooter` yerleştirilir.

## Kod üzerinden açıklama
```tsx
export async function PageShell({ theme, children }: PageShellProps) {
  const t = await getTranslations("navigation");
```
`async` bileşen: yalnızca **Server Component** olabilir. Sunucuda veri (burada çeviriler) beklenip HTML üretilir. İstemci bileşenleri `useTranslations` kullanır, sunucu bileşenleri `await getTranslations`.

```tsx
<a href="#main-content" className={`visually-hidden ${styles.skipLink}`}>
  {t("skipToContent")}
</a>
```
**Skip link:** Klavye kullanıcısı sayfaya gelince ilk Tab'da bu bağlantıyı görür. Enter'a basınca menüyü atlayıp doğrudan içeriğe geçer. Erişilebilirlik standartlarının (WCAG 2.4.1) önerdiği bir tekniktir.

```tsx
<main id="main-content" className={styles.main}>
```
`<main>` sayfanın ana içeriğidir ve sayfada bir tane olur. Ekran okuyucular bu **landmark** (işaret noktası) ile doğrudan içeriğe atlayabilir.

```tsx
export type PageTheme = "navy" | "sand";
```
Tema yalnızca iki değerden biri olabilir. `theme="dark"` gibi yanlış bir değer derlemede hata verir.

## Phase 7d–7e: kişisel site
`showNews` ve `footer` dışarıdan gelir (`SiteFrame`).

## Kullanılan kavramlar
- **Layout component / Template Method fikri:** Çerçeve sabit, içerik değişken.
- **Async Server Component**, **Landmarks**, **Skip link**, **Union types**

## Bağlantılı dosyalar
- `PageShell.module.css`, `SiteHeader.tsx`, `SiteFooter.tsx`
- `src/app/[locale]/(navy)/layout.tsx`, `(sand)/layout.tsx`
- `src/styles/themes.css`
