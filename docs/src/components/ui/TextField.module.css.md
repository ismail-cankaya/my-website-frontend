# `src/components/ui/TextField.module.css`

> **Özet:** Etiket, kutu, ipucu ve hata metninin görünümü; hatalı kutunun kırmızı kenarlığı.

## Kod üzerinden açıklama
```css
.control { border: 1px solid var(--color-border); border-radius: var(--radius-md); background-color: var(--color-card); font: inherit; }
```
Renkler yalnızca token'lardan gelir; alan lacivert sayfada koyu, kum sayfada (admin, Phase 6) açık görünür. `font: inherit`: tarayıcıların form alanlarına verdiği varsayılan yazı tipi yerine sitenin yazı tipi.

```css
.control[aria-invalid="true"] { border-color: var(--color-error); }
```
Hata görünümü bir sınıfla değil, **erişilebilirlik niteliğiyle** seçilir: ekran okuyucuya "hatalı" denmeden kırmızı kenarlık çıkamaz; ikisi hiçbir zaman birbirinden ayrışmaz.

```css
textarea.control { min-height: 9em; resize: vertical; }
```
Mesaj kutusu yalnızca dikey büyütülebilir; yatay büyütme düzeni bozardı.

## Kullanılan kavramlar
- **Attribute selector (`[aria-invalid]`)**, **Theme tokens**, **`font: inherit`**

## Bağlantılı dosyalar
- `TextField.tsx`
