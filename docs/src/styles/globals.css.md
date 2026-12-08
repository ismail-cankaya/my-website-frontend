# `src/styles/globals.css`

> **Özet:** Bütün siteye uygulanan temel stiller: token ve tema dosyalarının yüklenmesi, tarayıcı varsayılanlarının sıfırlanması, odak halkası ve "hareketi azalt" ayarı.

## Ne işe yarar?
Kök layout bu dosyayı bir kez import eder. Bileşen stilleri (CSS Modules) bunun üstüne kurulur.

## Nasıl çalışır? (adım adım)
1. `@import` ile token, tema ve tipografi dosyaları **sırayla** yüklenir (değişkenler kullanılmadan önce tanımlanmalı).
2. **CSS reset**: tarayıcıların farklı varsayılan boşlukları sıfırlanır.
3. Temel öğeler (`body`, `a`, `button`, `img`) siteye uygun hale getirilir.
4. Erişilebilirlik kuralları eklenir.

## Kod üzerinden açıklama
```css
*, *::before, *::after { box-sizing: border-box; }
```
Genişliğe kenarlık ve iç boşluk dahil edilir. `width: 100px` gerçekten 100px olur; hesap hatası olmaz.

```css
:focus-visible {
  outline: 2px solid var(--color-text);
}
```
Klavyeyle (Tab) gezinen kullanıcı nerede olduğunu görür. `:focus-visible` fareyle tıklamada halkayı göstermez, klavyede gösterir. Halka kobalt değil metin renginde, çünkü kobalt yalnızca buton ve bağlantılar için.

```css
.visually-hidden:not(:focus):not(:active) { ... clip-path: inset(50%); }
```
Gözle görünmeyen ama ekran okuyucunun okuduğu metin. "İçeriğe geç" bağlantısı bu sınıfı kullanır; Tab ile odaklanınca görünür olur.

```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0ms !important; transition-duration: 0ms !important; }
}
```
İşletim sisteminde "hareketi azalt" seçen kullanıcılar (hareket hassasiyeti, baş dönmesi) için bütün CSS animasyonları kapanır. Öğeler doğrudan son hallerinde görünür. Karar 006'nın zorunlu kuralıdır. `!important` burada bilinçlidir: bu kural her bileşen stilini ezmelidir.

```css
@media (prefers-reduced-motion: reduce) {
  [data-motion] { opacity: 1 !important; transform: none !important; }
}
```
**Phase 3a:** JavaScript ile hareket eden elementler (Motion) `data-motion` niteliği taşır. Motion bu elementlere satır içi stil yazar (`style="opacity:0"`); stylesheet'teki `!important` satır içi stilden güçlüdür ve elementi son haline koyar. Sunucu ziyaretçinin hareket tercihini bilemediği için bileşenler herkese aynı HTML'i çizer; ayarı tarayıcıda bu kural uygular. Ayrıntı: `src/components/motion/Reveal.tsx.md`.

## Kullanılan kavramlar
- **CSS reset**, **Cascade order**
- **Accessibility (a11y):** odak halkası, ekran okuyucu metni, hareket tercihi
- **Media queries:** kullanıcı/cihaz özelliğine göre stil
- **Specificity ve `!important`:** satır içi stili ezmenin tek yolu

## Bağlantılı dosyalar
- `src/app/[locale]/layout.tsx`: bu dosyayı yükler
- `src/styles/tokens.css`, `themes.css`, `typography.css`
