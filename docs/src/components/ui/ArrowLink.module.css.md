# `src/components/ui/ArrowLink.module.css`

> **Özet:** Ok bağlantısının görünümü: vurgu (kobalt) rengi, üzerine gelince oku 4px kaydıran geçiş. Geri bağlantısı daha sessizdir (soluk renk, küçük yazı).

## Kod üzerinden açıklama
```css
.link:hover .arrow { transform: translateX(4px); }
.back:hover .arrow { transform: translateX(-4px); }
```
Ok, bağlantının yönüne doğru kayar. Yalnızca `transform` canlandırıldığı için akıcıdır. Karar 006'daki mikro etkileşimlerden biri.

```css
color: var(--color-accent);
```
Kobalt yalnızca bağlantı ve vurgu metinlerinde kullanılır (Karar 002). Geri bağlantısı ise ana eylem değildir, soluk metin rengindedir.

## Bağlantılı dosyalar
- `ArrowLink.tsx`
