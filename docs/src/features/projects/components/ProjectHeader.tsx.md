# `src/features/projects/components/ProjectHeader.tsx`

> **Özet:** Proje sayfasının ilk ekranı: "← Tüm projeler", kategori etiketi, büyük başlık, özet ve proje künyesi.

## Nasıl çalışır? (adım adım)
1. Geri bağlantısı ve kategori hemen belirir (`FadeIn`).
2. Proje adı `LineReveal` ile tek satır olarak açılır.
3. 400ms sonra özet ve künye (`ProjectFacts`) belirir.

## Kod üzerinden açıklama
```tsx
<LineReveal lines={[project.title]} className={`display ${styles.title}`} />
```
`LineReveal` satır dizisi bekler; proje adı tek satır olduğu için tek elemanlı dizi verilir. Uzun adlar ekranda alt satıra kendiliğinden geçer, ama tek parça olarak açılır.

## Phase 7b: yüklenen görseller
Özetin altına `ProjectLinks` düğmeleri geldi.

## Kullanılan kavramlar
- **CSS-only first-screen animation:** İlk ekranda JavaScript'e bağlı `Reveal` kullanılmaz, yoksa içerik JavaScript yüklenene kadar görünmez kalırdı.

## Bağlantılı dosyalar
- `ProjectHeader.module.css`, `ProjectFacts.tsx`
- `src/components/ui/ArrowLink.tsx`, `Tag.tsx`, `src/components/motion/LineReveal.tsx`, `FadeIn.tsx`
