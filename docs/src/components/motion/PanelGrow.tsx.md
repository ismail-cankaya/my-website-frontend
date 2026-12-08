# `src/components/motion/PanelGrow.tsx`

> **Özet:** Yuvarlak köşeli bir paneli sarar. Panel biraz dar başlar (%94) ve üst kenarı ekranın altından ortasına gelene kadar tam genişliğe açılır.

## Ne işe yarar?
Sayfanın zemini değişmez (Karar 005). Farklı ton yalnızca panel olarak gelir. Panelin açılarak gelmesi, zemin değişmeden "yeni bir sahneye geçiyoruz" hissini verir.

## Nasıl çalışır?
`offset: ["start end", "start center"]`: panelin **üst** kenarı ekranın altındayken 0, ekranın ortasındayken 1. Ölçek `0.94 → 1`. Element `data-motion` taşır; hareket azaltılmışsa `globals.css` paneli tam genişlikte tutar.

## Kod üzerinden açıklama
```tsx
<PanelGrow>
  <Panel tone="raised">...</Panel>
</PanelGrow>
```
Hareket (PanelGrow) ile görünüm (Panel) ayrı bileşenlerdir. Panel hareketsiz bir yerde de kullanılabilir. Buna **Composition** (birleştirme) denir: küçük, tek işli parçaları iç içe koymak.

## Kullanılan kavramlar
- **Composition over configuration**
- **Separation of concerns:** Mimari kural: animasyonlar yalnızca `components/motion/` altında.

## Bağlantılı dosyalar
- `src/components/ui/Panel.tsx`, `Showcase.tsx`, `ProjectVisual.tsx`

## Dikkat
- Panelin içindeki ScaleOnScroll ile ölçekler çarpılır (0.94 × 0.86). Bu istenen derinlik etkisidir; ikisi farklı kaydırma aralıklarında çalışır.
