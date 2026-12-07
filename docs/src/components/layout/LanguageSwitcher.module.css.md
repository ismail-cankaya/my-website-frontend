# `src/components/layout/LanguageSwitcher.module.css`

> **Özet:** Dil seçicinin görünümü: küçük, harf aralıklı "TR EN" yazısı; seçili dil tam renkte, diğeri soluk.

## Kod üzerinden açıklama
```css
.option { color: var(--color-text-muted); }
.option:hover, .current { color: var(--color-text); }
```
Seçili dil ile seçili olmayan dil arasındaki fark yalnızca renk tonudur. Kobalt kullanılmaz; kobalt "iletişim" gibi eylem bağlantılarına ayrılmıştır.

```css
.option { padding: var(--space-1) var(--space-2); }
```
İç boşluk tıklama alanını büyütür. Küçük metinlerde parmakla dokunmayı kolaylaştırır.

## Bağlantılı dosyalar
- `LanguageSwitcher.tsx`
