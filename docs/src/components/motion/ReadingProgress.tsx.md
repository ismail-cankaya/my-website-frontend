# `src/components/motion/ReadingProgress.tsx`

> **Özet:** Makale sayfasının en üstünde, okudukça dolan ince çizgi.

## Ne işe yarar?
Okuyucu yazının ne kadarını okuduğunu ve ne kadar kaldığını bir bakışta görür (prototip `article.html`).

## Kod üzerinden açıklama
```tsx
const { scrollYProgress } = useScroll();

return <motion.div className={styles.bar} style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
```
- `useScroll()` hedef verilmeden çağrılınca bütün sayfanın kaydırma ilerlemesini verir: en üstte 0, en altta 1.
- Bu değer bir **MotionValue**'dur: değiştiğinde React yeniden çizim yapmaz, Motion yalnızca elementin stilini günceller. Kaydırma boyunca saniyede onlarca güncelleme olur; React render'ı olmadan bu ucuzdur.
- Çizgi genişliği değil, `scaleX` (yatay ölçek) değişir: yalnızca `transform` (Karar 006), sayfa yeniden yerleştirilmez.
- `aria-hidden`: görsel bir yardımcıdır; ekran okuyucunun duyuracağı bir bilgi değildir.

### Neden `data-motion` yok?
Diğer hareketli bileşenler `data-motion` taşır ve hareket azaltılmışsa `globals.css` onları `transform: none` ile son haline koyar. Bu çizgide `transform: none` "tam dolu çizgi" demek olurdu: yanlış bilgi. Çizgi kendi kendine hareket etmez, yalnızca kaydırma çubuğu gibi konumu yansıtır; bu yüzden hareket azaltma ayarında da çalışmaya devam eder.

## Kullanılan kavramlar
- **Scroll-linked animation**, **MotionValue**, **GPU dostu `transform`**, **Accessibility: `aria-hidden`, prefers-reduced-motion**

## Bağlantılı dosyalar
- `ReadingProgress.module.css`, `src/features/posts/components/ArticlePage.tsx`, `Reveal.tsx.md` (`data-motion` yaklaşımı)
