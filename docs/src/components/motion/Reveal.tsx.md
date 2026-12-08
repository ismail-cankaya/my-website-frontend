# `src/components/motion/Reveal.tsx`

> **Özet:** İçine konan içeriği, ekrana ilk girdiğinde 24px aşağıdan yukarı kayarak ve belirerek gösterir. Gruplarda her öğe 80ms arayla gelir.

## Ne işe yarar?
Kartlar, liste satırları ve bölüm başlıkları sayfa kaydırıldıkça sırayla belirir (Karar 006, "Beliren öğeler"). Phase 3a'da proje kartları, sayılar ve kapanış bölümü bunu kullanır.

Kullanım:
```tsx
{projects.map((project, index) => (
  <Reveal key={project.id} index={index}>
    <ProjectCard project={project} />
  </Reveal>
))}
```

## Nasıl çalışır? (adım adım)
1. `motion.div` başlangıçta görünmez ve 24px aşağıdadır (`initial`).
2. Öğe ekrana girince (`whileInView`) son haline (`opacity: 1, y: 0`) geçer.
3. `once: true`: animasyon bir kez oynar; yukarı kaydırınca tekrar gizlenmez.

## Kod üzerinden açıklama
```tsx
viewport={{ once: true, margin: "0px 0px -10% 0px" }}
```
`margin` alt kenarı %10 içeri çeker. Öğe ekranın en altına değdiği anda değil, biraz daha içeri girince başlar ve kullanıcı animasyonu gerçekten görür. Motion bunun için arka planda **IntersectionObserver** kullanır.

```tsx
transition={{ duration: DURATION_REVEAL_SECONDS, ease: EASE_OUT, delay: index * STAGGER_SECONDS }}
```
`delay = index × 0.08 sn`: 1. öğe hemen, 2. öğe 80ms sonra, 3. öğe 160ms sonra... Buna **stagger** (kademeli giriş) denir. Değerler Phase 3a'dan beri `motionTokens.ts`'ten gelir; diğer JavaScript animasyonlarıyla aynı kaynağı paylaşır.

### Hareket azaltma neden JavaScript'te değil, CSS'te? (Phase 3a dersi)
İlk sürümde bileşen `useReducedMotion()` ile iki farklı şey çiziyordu: hareket açıksa `motion.div`, kapalıysa düz `div`. Bu bir **hydration mismatch** (sunucu/istemci uyuşmazlığı) yaratıyordu:
1. Sunucu ziyaretçinin tercihini bilemez; `motion.div`'i `style="opacity:0; transform:translateY(24px)"` ile çizer.
2. Tarayıcıda React, sunucunun HTML'ini devralırken (**hydration**) düz `div` çizmek ister.
3. React hydration sırasında farklı nitelikleri **düzeltmez**, yalnızca uyarır. Sunucunun `opacity:0`'ı kalır.
4. Sonuç: hareketi azaltan kullanıcı içeriği **hiç göremiyordu**.

Çözüm: Bileşen herkese aynı şeyi çizer ve hareket eden elemente `data-motion` niteliği koyar. `globals.css` içindeki kural, hareket azaltılmışsa bu elementleri `!important` ile son yerine koyar. Stylesheet'teki `!important`, Motion'ın yazdığı satır içi (inline) stilleri ezer. Bu durum `e2e/reduced-motion.spec.ts` ile korunur.

## Kullanılan kavramlar
- **IntersectionObserver**, **Stagger**, **Declarative animation**
- **Hydration, hydration mismatch**
- **Progressive enhancement:** hareket bir ek katmandır, içerik onsuz da tam görünür.

## Bağlantılı dosyalar
- `motionTokens.ts`, `MotionProvider.tsx`, `my-website-docs/decisions/006-motion.md`

## Dikkat
- JavaScript yüklenmeden önce içerik görünmez durumdadır (sunucu `opacity: 0` yazar). Bu yüzden Reveal yalnızca ilk ekranın **altındaki** içerik için kullanılır. İlk ekranda (hero, proje başlığı) saf CSS olan `LineReveal` ve `FadeIn` kullanılır.
