# `src/features/home/components/Statement.tsx`

> **Özet:** Ana sayfanın ikinci bölümü: "nasıl çalışıyoruz" metni ile geliştirdiğimiz projelerin ekranları yan yana. Kaydırdıkça metin kelime kelime aydınlanır, sağda proje ekranları iki sütun hâlinde ters yönlere akar.

## Ne işe yarar?
Önceden bu bölümde yalnızca büyük bir paragraf vardı. 2026-12-09'da önizlemede seçilen "yan yazı + film şeridi" (C) tasarımına geçildi (`my-website-docs/phases/phase-3b-content-pages.md`, Ek). Bölüm içeriği hazırlar; sabitleme ve akış `FilmStrip` hareket bileşenindedir.

## Nasıl çalışır? (adım adım)
1. Dil, çeviriler ve projeler sunucuda alınır (`getProjects`).
2. Projelerin yıllarından aralık hesaplanır: en küçük ve en büyük yıl → "Projeler · 2024 — 2026".
3. Her proje bir `ProjectTile` kutusuna çevrilir ve `FilmStrip`'e `items` olarak verilir.
4. Ortadaki içerik `FilmStrip`'in `children`'ıdır: küçük üst başlık, `WordHighlight` paragrafı ve "Tüm projeler →" bağlantısı.

## Kod üzerinden açıklama
```tsx
export async function Statement() {
  const locale = await getLocale();
  const t = await getTranslations("home");
  const projects = await getProjects(locale);
```
Bileşen artık `async`'tir, çünkü proje verisini bekler. `async` bileşenlerde hook (`useTranslations`) kullanılamaz; yerine sunucu fonksiyonları (`getTranslations`, `getLocale`) kullanılır. Aynı yapı `FeaturedProjects.tsx`'te de var.

```tsx
t("statementSection.side", { from: Math.min(...years), to: Math.max(...years) })
```
Çeviri metni `"Projeler · {from} — {to}"` biçimindedir. `{from}` ve `{to}` yer tutuculardır (**ICU message format**). Yeni bir yılın projesi eklenince yazı kendiliğinden güncellenir.

```tsx
tile: <ProjectTile project={project} />,
```
Kutular sunucuda çizilip `FilmStrip`'e (istemci bileşeni) hazır olarak verilir. Proje verisi ve çeviriler tarayıcıya JavaScript olarak gönderilmez, yalnızca çizilmiş HTML gider.

## Phase 7d–7e: kişisel site
Proje yoksa bölüm görünmez; tek yıl varsa aralık yerine o yıl yazılır.

## Kullanılan kavramlar
- **Separation of concerns:** İçerik burada, hareket `FilmStrip`'te.
- **Server Component + Client Component birlikteliği:** Sunucu içeriği hazırlar, istemci yalnızca hareketi yönetir.
- **Facade:** Proje verisi yalnızca `features/projects/api.ts` üzerinden alınır.

## Bağlantılı dosyalar
- `Statement.module.css`
- `src/components/motion/FilmStrip.tsx`, `src/components/motion/WordHighlight.tsx`
- `src/features/projects/components/ProjectTile.tsx`, `src/features/projects/api.ts`
- `src/messages/tr.json`, `en.json` → `home.statement`, `home.statementSection`
