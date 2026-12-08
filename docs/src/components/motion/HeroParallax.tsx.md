# `src/components/motion/HeroParallax.tsx`

> **Özet:** Ana sayfanın ilk ekranı kaydırılırken içeriği hafifçe küçültür (%100 → %92), 60px yukarı kaydırır ve soldurur. İlk ekrandan sonraki bölüme geçiş yumuşar.

## Ne işe yarar?
Karar 006'daki "Hero parallax" efekti. Apple ürün sayfalarındaki "sahne değişiyor" hissini verir.

## Nasıl çalışır? (adım adım)
1. `useScroll()` sayfanın kaydırma miktarını (`scrollY`, piksel) bir **MotionValue** olarak verir.
2. `toScreenProgress` bunu ekran yüksekliğine böler: en üstte 0, bir ekran aşağıda 1 (en fazla 1).
3. `useTransform` bu 0–1 değerini üç değere çevirir: ölçek `1 → 0.92`, dikey kayma `0 → -60px`, saydamlık `1 → 0` (ekranın %75'inde tamamen solar).
4. Bu değerler `motion.div`'in `style`'ına verilir. Değişince React yeniden çizilmez; Motion doğrudan elementin stilini günceller.

## Kod üzerinden açıklama
```ts
function toScreenProgress(scrollY: number): number {
  if (typeof window === "undefined") return 0;
  return Math.min(scrollY / window.innerHeight, 1);
}
```
Bileşen önce sunucuda çizilir, orada `window` yoktur. `useTransform` ilk değeri hemen hesapladığı için sunucuda 0 döndürülür. Bu kontrole **SSR guard** denir.

```ts
const opacity = useTransform(progress, [0, 0.75], [1, 0]);
```
**Interpolation (ara değer bulma):** Girdi 0 ile 0.75 arasındayken çıktı 1'den 0'a orantılı iner. 0.75'ten sonra 0'da kalır.

## Kullanılan kavramlar
- **Scroll-linked animation:** Zamana değil kaydırma konumuna bağlı animasyon.
- **MotionValue:** React state'i olmadan değişen, değişince yalnızca ilgili stili güncelleyen değer. Saniyede 60 kez React render'ı yapmamak için.
- **Erişilebilirlik:** Element `data-motion` taşır; hareket azaltılmışsa `globals.css` onu yerinde tutar (ayrıntı: `Reveal.tsx.md`, "Hareket azaltma neden CSS'te?").

## Bağlantılı dosyalar
- `src/features/home/components/Hero.tsx`: kullanan yer
- `my-website-docs/decisions/006-motion.md`

## Dikkat
- Yalnızca `transform` ve `opacity` değişir. Bunlar sayfa düzenini yeniden hesaplatmadığı için akıcıdır.
- Hero'nun açılış animasyonları (LineReveal, FadeIn) CSS'tir ve bu bileşenin **içinde** çalışır; ikisi birbirini etkilemez.
