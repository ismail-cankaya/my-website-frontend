# `src/features/contact/components/ContactDetails.module.css`

> **Özet:** İletişim bilgilerinin alt alta dizilişi, değer boyutu ve e-posta bağlantısının rengi.

## Kod üzerinden açıklama
```css
.details dd { margin-top: var(--space-1); font-size: var(--text-lead); }
.link { color: var(--color-accent); }
```
Etiketler küçük ve soluk, değerler büyük: göz önce değeri görür. E-posta bir bağlantı olduğu için kobalt (Karar 002).

## Phase 7d–7e: kişisel site
Bağlantı stili `ProfileLinks`e taşındı.

## Kullanılan kavramlar
- **Typographic hierarchy**, **Accent color kuralı**

## Bağlantılı dosyalar
- `ContactDetails.tsx`
