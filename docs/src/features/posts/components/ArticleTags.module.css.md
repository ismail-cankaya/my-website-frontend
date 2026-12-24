# `src/features/posts/components/ArticleTags.module.css`

> **Özet:** Etiketleri yan yana dizer, üstlerine ince bir ayırıcı çizgi koyar.

## Kod üzerinden açıklama
```css
.tags { display: flex; flex-wrap: wrap; gap: var(--space-2); padding-top: var(--space-6); border-top: 1px solid var(--color-border); }
```
- `flex-wrap: wrap`: etiketler sığmazsa alt satıra geçer.
- `border-top`: yazının bittiğini gösteren ince çizgi (prototip). Renk temadan gelir; kum sayfada açık ton.

## Phase 7g: arama, etiketler, RSS
Etiket bağlantısının görünümü eklendi.

## Kullanılan kavramlar
- **Flexbox, `gap`**, **Theme tokens**

## Bağlantılı dosyalar
- `ArticleTags.tsx`
