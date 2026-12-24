# `src/features/about/components/AboutStatement.tsx`

> **Özet:** Değerlerimizi anlatan büyük paragraf; kelimeleri kaydırdıkça aydınlanır.

## Kod üzerinden açıklama
```tsx
<WordHighlight text={t("statement")} className={styles.text} />
```
Ana sayfadaki ifade bölümüyle aynı hareket bileşeni (`components/motion/WordHighlight`), farklı metin. Hareket mantığı tek yerde yazılır; özellik bileşenleri yalnızca içeriği verir (`architecture.md`: animasyonlar yalnızca `components/motion/`).

## Phase 7d–7e: kişisel site
Metin birinci tekil kişiyle yazıldı.

## Kullanılan kavramlar
- **Scroll-linked animation**, **Separation of concerns (hareket ile içeriğin ayrılması)**

## Bağlantılı dosyalar
- `AboutStatement.module.css`, `src/components/motion/WordHighlight.tsx`
