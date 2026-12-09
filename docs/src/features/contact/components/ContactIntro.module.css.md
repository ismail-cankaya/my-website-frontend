# `src/features/contact/components/ContactIntro.module.css`

> **Özet:** İletişim başlık bölümünün boşlukları; diğer tanıtım sayfası başlıklarıyla aynı ölçüler.

## Kod üzerinden açıklama
```css
.intro { padding-top: calc(var(--header-height) + var(--space-9)); padding-bottom: var(--space-8); }
```
Sabit site başlığının yüksekliği + 96px. Bütün tanıtım sayfaları aynı noktadan başlar.

## Kullanılan kavramlar
- **`calc()`**, **Design tokens**

## Bağlantılı dosyalar
- `ContactIntro.tsx`
