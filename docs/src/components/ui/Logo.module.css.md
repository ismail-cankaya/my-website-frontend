# `src/components/ui/Logo.module.css`

> **Özet:** Yazı logosunun görünümü: Instrument Sans yarı kalın (600), hafif sıkı harf aralığı, temanın metin rengi.

## Kod üzerinden açıklama
```css
.logo {
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-text);
}
```
Değerler `design/brand.md`'deki logo kuralından gelir. Renk kobalt değil metin rengidir: logo marka işaretidir, tıklanabilir vurgu bağlantısı gibi görünmemelidir. `var(--color-text)` sayesinde lacivert temada açık, kum temada koyu görünür.

## Bağlantılı dosyalar
- `Logo.tsx`, `my-website-docs/design/brand.md`
