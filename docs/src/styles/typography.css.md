# `src/styles/typography.css`

> **Özet:** Yazı ölçeğinin hazır sınıfları: `.display`, `.h1`–`.h4`, `.lead`, `.small`, `.caption`, `.eyebrow`, `.muted`.

## Ne işe yarar?
Başlık stilleri her bileşende tekrar yazılmasın diye ortak sınıf olarak tanımlıdır. Kullanım: `<h1 className="h1">`. Bileşene özel boşluk ve konum ise CSS Module dosyasında kalır.

Görünüş ile anlam ayrıdır: bir `<h2>` etiketi `.h1` görünümünde olabilir. HTML etiketi sayfanın yapısını (ekran okuyucular ve SEO için), sınıf ise görünümünü belirler.

## Kod üzerinden açıklama
```css
.display {
  font-size: var(--text-display);
  line-height: 1.02;
  letter-spacing: -0.04em;
}
```
Büyük başlıklarda satır aralığı sıkı (1.02), harf aralığı negatiftir. Büyük boyutta harfler arası boşluk göze fazla gelir; Apple tipografisinin "sıkı" görünümü buradan gelir. Değerler `tokens.md`'deki tablodan alınmıştır.

```css
.eyebrow { text-transform: uppercase; color: var(--color-accent); }
```
Başlığın üstündeki küçük etiket ("YAZILIM VE ÜRÜN GELİŞTİRME"). Kobalt yalnızca buton ve vurgu metninde kullanılır kuralına uyar.

## Kullanılan kavramlar
- **Utility classes:** Tek bir görevi olan, tekrar kullanılan sınıflar.
- **Semantic HTML vs. visual style**

## Bağlantılı dosyalar
- `src/styles/tokens.css`, `src/features/home/components/Hero.tsx`

## Dikkat
- Türkçe büyük harf dönüşümü (`i` → `İ`) için `<html lang="tr">` gereklidir; kök layout bunu ayarlar. `lang` yanlış olursa "GELIŞTIRME" gibi hatalı büyük harf çıkar.
