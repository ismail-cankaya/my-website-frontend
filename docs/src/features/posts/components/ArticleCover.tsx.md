# `src/features/posts/components/ArticleCover.tsx`

> **Özet:** Makale başlığının altındaki kapak: kum sayfada, kaydırdıkça genişleyen lacivert bir panel içinde ürün çizimi.

## Ne işe yarar?
Karar 005: bir sayfanın zemini değişmez; farklı ton yalnızca yuvarlak köşeli **panel** olarak gelir. Kum sayfadaki lacivert panel, Phase 3b'de `Panel` bileşenine eklenen `navy` tonudur.

## Kod üzerinden açıklama
```tsx
<PanelGrow className={styles.wrapper}>
  <Panel tone="navy" className={styles.panel}>
    <ProductMock variant={post.cover} className={styles.mock} />
  </Panel>
</PanelGrow>
```
- `PanelGrow`: panel %94 genişlikte başlar, ekranın ortasına gelince tam boyuta ulaşır (proje detayındaki hareketle aynı).
- `post.cover`: her yazının kendi kapak çizimi. Görsel yükleme gelince (Phase 6–7) gerçek kapak resmi olacak.

## Phase 7b: yüklenen görseller
Kapak: yüklenen görsel, yoksa çizim.

## Kullanılan kavramlar
- **Composition (bileşenleri iç içe kurmak)**, **Scroll-linked animation**, **Theme tokens (panel tonu)**

## Bağlantılı dosyalar
- `ArticleCover.module.css`, `src/components/ui/Panel.tsx`, `src/components/motion/PanelGrow.tsx`
