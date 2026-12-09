# `src/components/motion/FilmStrip.module.css`

> **Özet:** Film şeridi bölümünün düzeni: 380vh yüksekliğinde bir bölüm, içinde ekrana yapışan üç sütun (dikey yazı | metin | proje sütunları). Telefonda ve hareket azaltıldığında sabitleme kapanır, projeler sade bir ızgarada durur.

## Kod üzerinden açıklama
```css
.section { height: 380vh; }
.pin { position: sticky; top: 0; height: 100vh; overflow: clip; }
```
Bölümün yüksekliği, içeriğin ekranda sabit kalacağı kaydırma mesafesini belirler: 380vh − 100vh = 280vh. `overflow: clip` ekrandan taşan proje sütunlarını keser.

**Neden `hidden` değil, `clip`?** İkisi de taşanı gizler, ama `hidden` kutu yine bir **scroll container**'dır: JavaScript ya da tarayıcı onu içeriden kaydırabilir. Klavyeyle ekran dışındaki bir proje kutusuna gelinince tarayıcı tam bunu yapıyor, metin ekrandan kayıyordu (2026-12-09 denetimi, ayrıntı `FilmStrip.tsx.md`). `clip` kutusu hiçbir şekilde kaydırılamaz. Ayrıca `clip`, yapışkan (`sticky`) konumlamayı bozmaz.

```css
grid-template-rows: 100%;
grid-template-columns: 56px minmax(0, 1fr) minmax(0, 1.2fr);
```
Satır yüksekliği ekrana sabitlenir. Proje sütunları çok uzun olduğu için, sabitlenmeseydi satır büyür ve ortadaki metin ekranın dışına kayardı. `minmax(0, …)` bir sütunun içeriği yüzünden genişlemesini engeller. Örneğin koddan oluşan bir ekrandaki uzun satır, sütunu ekranın dışına itiyordu.

```css
.side p { writing-mode: vertical-rl; transform: rotate(180deg); }
```
**`writing-mode`** yazıyı dikey yazdırır; yukarıdan aşağı okunur. `rotate(180deg)` ile kitap sırtındaki gibi aşağıdan yukarı okunur. `text-transform: uppercase` Türkçe büyük harfleri doğru üretir ("i" → "İ"), çünkü sayfanın `lang` değeri `tr`'dir.

```css
@media (max-width: 768px), (prefers-reduced-motion: reduce) { ... }
```
Virgül "veya" anlamına gelir. Telefonda sütunlar okunamayacak kadar daralırdı. Hareket azaltıldığında ise akan sütunlar istenmez. İki durumda da bölüm normal yüksekliğine döner, kopyalar (`[data-copy]`) ve sağ sütun gizlenir, dört proje 2 sütunluk ızgarada bir kez görünür. `transform: none !important`, Motion'ın satır içi yazdığı kaydırmayı geçersiz kılar.

## Kullanılan kavramlar
- **Sticky positioning**, **CSS Grid**, **`writing-mode`**, **Media query** (birden fazla koşul), **Responsive design**

## Bağlantılı dosyalar
- `FilmStrip.tsx`
- `src/styles/tokens.css`: `--content-width`, `--page-margin`, boşluk ölçüleri

## Dikkat / sık yapılan hatalar
- Telefonda gizlenen kopyalar `inert` olduğu için erişilebilirlik ağacında zaten yoktur. `display: none` yalnızca görüntüyü düzeltir.
