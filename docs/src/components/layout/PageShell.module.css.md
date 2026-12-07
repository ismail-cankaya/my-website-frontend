# `src/components/layout/PageShell.module.css`

> **Özet:** Sayfa çerçevesinin yerleşimi: footer'ı her zaman en alta iten esnek kutu, sabit header için üst boşluk ve odaklanınca görünen skip link.

## Kod üzerinden açıklama
```css
.shell { display: flex; flex-direction: column; min-height: 100dvh; }
.main  { flex: 1; padding-top: var(--header-height); }
```
- **Sticky footer** tekniği: kısa sayfalarda (ör. 404) footer ekranın ortasında kalmaz. `main` kalan bütün alanı doldurur (`flex: 1`) ve footer'ı en alta iter.
- `100dvh` (**dynamic viewport height**): mobilde adres çubuğu açılıp kapandıkça değişen gerçek ekran yüksekliği. Eski `100vh` mobilde adres çubuğunun altına taşabiliyordu.
- `padding-top`: header `position: fixed` olduğu için akışın dışındadır; içerik header'ın altına girmesin diye header yüksekliği kadar boşluk bırakılır.

```css
.skipLink:focus { position: fixed; top: var(--space-3); ... }
```
Görünmez olan skip link, Tab ile odaklanınca sol üstte buton gibi görünür.

## Kullanılan kavramlar
- **Flexbox sticky footer**, **Dynamic viewport units**

## Bağlantılı dosyalar
- `PageShell.tsx`, `src/styles/globals.css` (`.visually-hidden`)
