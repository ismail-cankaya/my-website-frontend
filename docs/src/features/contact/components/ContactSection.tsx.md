# `src/features/contact/components/ContactSection.tsx`

> **Özet:** Form solda, iletişim bilgileri sağda (telefonda alt alta).

## Kod üzerinden açıklama
```tsx
<FadeIn delay={700}><ContactForm /></FadeIn>
<FadeIn delay={800}><ContactDetails /></FadeIn>
```
Sunucu bileşeni, istemci bileşenini (`ContactForm`) çocuk olarak çizebilir; yalnızca form tarayıcıda etkileşimli olur, sayfanın geri kalanı sunucuda kalır. Form ve bilgiler başlık açıldıktan sonra sırayla belirir.

## Kullanılan kavramlar
- **Server + Client Component birlikteliği**, **Layout composition**

## Bağlantılı dosyalar
- `ContactSection.module.css`, `ContactForm.tsx`, `ContactDetails.tsx`
