# `src/components/ui/StatList.module.css`

> **Özet:** Rakam sırasının görünümü: üstte ince çizgi, üç sütun, büyük ve eşit genişlikli rakamlar; telefonda alt alta.

## Kod üzerinden açıklama
```css
.item { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
```
HTML'de etiket önce gelir (doğru okuma sırası), ekranda rakam üstte durur.

```css
font-variant-numeric: tabular-nums;
```
**Tabular figures:** Bütün rakamlar aynı genişlikte çizilir. Sayaç sayarken metin sağa sola titremez.

## Bağlantılı dosyalar
- `StatList.tsx`
