# `src/features/contact/components/ContactForm.module.css`

> **Özet:** Formun alan düzeni, bal küpünün gizlenmesi ve durum mesajının renkleri.

## Kod üzerinden açıklama
```css
.row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
```
Ad ve e-posta geniş ekranda yan yana; 640px altında alt alta.

```css
.honeypot { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
```
Alan ekranın çok dışına taşınır. `display: none` kullanılmaz: bazı botlar gizli alanları bu yolla tanıyıp atlar.

```css
.status:empty { display: none; }
.status[data-status="success"] { color: var(--color-success); }
```
- Mesaj yokken paragraf yer kaplamaz ama sayfada kalır; canlı bölgenin baştan var olması gerekir, yoksa ilk duyuru kaçabilir.
- Renk `data-status` niteliğinden gelir: başarı yeşil, hata kırmızı (tema token'ları).

## Phase 7c
Teslim hataları da hata renginde; `.privacyLink` eklendi.

## Phase 8: SEO ve erişilebilirlik
Cümle içindeki gizlilik bağlantısının altı çizilidir.

## Kullanılan kavramlar
- **Visually hidden teknikleri**, **`:empty` seçicisi**, **Data attribute ile stil**

## Bağlantılı dosyalar
- `ContactForm.tsx`
