# `src/features/projects/components/ProjectsIntro.tsx`

> **Özet:** Proje listesi sayfasının başlık alanı: üst etiket, iki satırda açılan büyük başlık ve kısa giriş metni.

## Nasıl çalışır?
Ana sayfanın hero'suyla aynı açılış dilini kullanır (`FadeIn` + `LineReveal`). Bu animasyonlar saf CSS'tir; sayfanın ilk ekranında JavaScript beklemeden oynarlar.

## Kod üzerinden açıklama
```tsx
<header className={styles.intro}>
```
Sayfanın giriş bölümü `header` elementidir (sitenin üst menüsü olan `banner`'dan farklı olarak `main` içindedir). Sayfadaki tek `h1` buradadır.

## Kullanılan kavramlar
- **Semantic HTML (`header` içinde `h1`)**, **CSS-only first-screen animation**

## Bağlantılı dosyalar
- `ProjectsIntro.module.css`, `src/components/motion/LineReveal.tsx`, `FadeIn.tsx`
