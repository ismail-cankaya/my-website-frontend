# `src/components/ui/StatList.tsx`

> **Özet:** Büyük rakamlardan oluşan bir sıra; her rakamın altında kısa bir açıklama. Rakamlar ekrana girince sayar, öğeler sırayla belirir.

## Ne işe yarar?
Ana sayfadaki şirket rakamları ve proje sayfasındaki sonuç rakamları aynı görünümü paylaşır.

## Kod üzerinden açıklama
```tsx
<dl className={styles.list}>
  <Reveal ...>
    <dt>{item.label}</dt>
    <dd><CountUp ... /></dd>
  </Reveal>
</dl>
```
**Description list (`dl`)**: "terim – açıklama" çiftleri için HTML'in kendi elementi. Burada terim etiket ("Yayındaki proje"), açıklama rakamdır. `Reveal`'in ürettiği `div` bir çifti sarar; HTML standardı `dl` içinde çiftleri `div` ile gruplamaya izin verir.

Görsel sıra (rakam üstte) ile HTML sırası (etiket önce) farklıdır; CSS'te `flex-direction: column-reverse` ile çevrilir. Ekran okuyucu "Yayındaki proje: 12" diye okur.

**Not:** `dl`'nin kendine ait bir rolü olmadığı için `aria-label` verilmez. Bölüme ad gerekiyorsa onu çevreleyen `section` alır (`Stats.tsx`).

## Kullanılan kavramlar
- **Semantic HTML (`dl`/`dt`/`dd`)**
- **Composition:** Görünüm (StatList) + hareket (Reveal, CountUp)

## Bağlantılı dosyalar
- `StatList.module.css`, `src/components/motion/CountUp.tsx`, `Reveal.tsx`
- `src/features/home/components/Stats.tsx`, `src/features/projects/components/ProjectResults.tsx`
