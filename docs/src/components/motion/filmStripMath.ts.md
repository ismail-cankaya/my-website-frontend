# `src/components/motion/filmStripMath.ts`

> **Özet:** Film şeridinin iki saf hesap fonksiyonu. `getActiveIndex` kaydırma ilerlemesini (0 ile 1 arası) "kaçıncı projedeyiz" sırasına çevirir ("02 / 04" sayacı). `getTileScrollTop` klavyeyle odaklanılan bir proje kutusunu ekranın ortasına getirecek sayfa kaydırma konumunu bulur.

## Ne işe yarar?
Hesap React'ten ve tarayıcıdan bağımsız olduğu için ayrı bir dosyada durur ve birim testiyle kolayca denenir (`filmStripMath.test.ts`).

## Nasıl çalışır? (adım adım)
### `getActiveIndex`
1. Her proje kaydırmanın eşit bir dilimini alır. 4 projede dilimler 0–0.25, 0.25–0.5, 0.5–0.75 ve 0.75–1'dir.
2. `Math.floor(progress * count)` ilerlemenin hangi dilime düştüğünü bulur: 0.6 × 4 = 2.4 → 2 (üçüncü proje).
3. Sonuç 0 ile `count - 1` arasında tutulur (**clamp**). Tam sonda ilerleme 1 olduğunda 1 × 4 = 4 çıkar, bu da olmayan beşinci projeye denk gelir. Sınırlama onu son projede tutar.

### `getTileScrollTop` (2026-12-09 denetiminde eklendi)
Klavyeyle gezen biri Tab ile 3. veya 4. proje kutusuna geldiğinde o kutu henüz ekranın çok altındaydı. Tarayıcı kutuyu göstermek için sabitlenmiş kutunun **içini** kaydırıyordu; metin ve yan yazı ekrandan çıkıyor, düzen bozuk kalıyordu. Bu fonksiyon doğru çözümü hesaplar: sayfayı, sütunun o kutuyu ekranın ortasına getirdiği noktaya kaydırmak.

1. Sabitli kaydırma mesafesi: `sectionHeight - viewportHeight` (bölüm boyunca içerik ekranda durur).
2. Sütun bu mesafede kendi yüksekliğinin yarısı kadar yukarı kayar (`columnHeight / 2`, iki kopya olduğu için).
3. Kutunun ortası ekranın ortasına gelmek için `tileTop + tileHeight / 2 - viewportHeight / 2` kadar yukarı kaymalı.
4. Bu mesafenin sütunun toplam kaymasına oranı ilerlemedir (0–1 arasında sınırlanır, **clamp**).
5. Sonuç: `sectionTop + ilerleme × sabitli mesafe`.

Altı ölçü tek bir nesneyle (`TileLayout`) verilir: mimari kural gereği 3'ten fazla parametre nesne olur ve çağıran taraf her sayının ne olduğunu adıyla yazar.

## Kod üzerinden açıklama
```ts
if (count <= 0) return 0;
```
**Guard clause:** Liste boşsa hesaba hiç girilmez.

## Kullanılan kavramlar
- **Pure function:** Aynı girdiye her zaman aynı çıktı; dışarıdaki hiçbir şeyi değiştirmez.
- **Clamp:** Bir sayıyı bir aralığın içinde tutmak.
- **Parameter object:** Çok sayıda parametreyi adlı alanları olan tek bir nesneyle vermek.

## Bağlantılı dosyalar
- `FilmStrip.tsx`, `filmStripMath.test.ts`
