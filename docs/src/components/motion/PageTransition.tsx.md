# `src/components/motion/PageTransition.tsx`

> **Özet:** Her sayfa açıldığında içeriğin kısa ve hafif bir yukarı kayma ile belirmesini sağlayan sarmalayıcı.

## Ne işe yarar?
Sayfalar arası geçiş "kesme" gibi değil yumuşak hissettirir (Karar 006, "Sayfa geçişi", 450ms). Header ve footer bu animasyona dahil değildir; yalnızca sayfa içeriği hareket eder, çerçeve sabit kalır.

## Nasıl çalışır?
Bu bileşen route grubundaki `template.tsx` dosyasında kullanılır. **Layout ile template arasındaki fark:**
- `layout.tsx` sayfalar arasında **korunur**; header gibi kalıcı parçalar içindir.
- `template.tsx` her gezinmede **yeniden oluşturulur**.

Template yeniden oluşturulunca içindeki `div` DOM'a yeni eklenmiş olur ve CSS animasyonu baştan oynar. JavaScript ile "sayfa değişti mi?" takibi gerekmez.

## Kod üzerinden açıklama
```tsx
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className={styles.page}>{children}</div>;
}
```
`ReactNode`: JSX olarak render edilebilecek her şeyin tipi (bileşen, metin, liste...).

## Kullanılan kavramlar
- **Next.js template vs. layout**, **CSS animation on mount**

## Bağlantılı dosyalar
- `PageTransition.module.css`
- `src/app/[locale]/(navy)/template.tsx`, `(sand)/template.tsx`
