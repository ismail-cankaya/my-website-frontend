# `src/features/about/components/AboutIntro.module.css`

> **Özet:** Hakkımızda başlık bölümünün boşlukları; diğer tanıtım sayfası başlıklarıyla aynı ölçüler.

## Kod üzerinden açıklama
```css
.intro { padding-top: calc(var(--header-height) + var(--space-9)); padding-bottom: var(--space-8); }
.title { margin-top: var(--space-5); }
.lead { margin-top: var(--space-6); }
```
Sabit site başlığının altından 96px boşlukla başlar; etiket, başlık ve giriş arasındaki boşluklar boşluk ölçeğinden gelir.

## Kullanılan kavramlar
- **Design tokens: spacing scale**, **`calc()`**

## Bağlantılı dosyalar
- `AboutIntro.tsx`
