# `src/components/motion/Reveal.tsx`

> **Özet:** İçine konan içeriği, ekrana ilk girdiğinde 24px aşağıdan yukarı kayarak ve belirerek gösterir. Gruplarda her öğe 80ms arayla gelir.

## Ne işe yarar?
Kartlar, liste satırları ve bölüm başlıkları sayfa kaydırıldıkça sırayla belirir (Karar 006, "Beliren öğeler"). Phase 3'te proje kartları ve yazı listesi bunu kullanacak.

Kullanım:
```tsx
{projects.map((project, index) => (
  <Reveal key={project.slug} index={index}>
    <ProjectCard project={project} />
  </Reveal>
))}
```

## Nasıl çalışır? (adım adım)
1. Hareket azaltılmışsa içerik düz bir `div` içinde, animasyonsuz döner.
2. Değilse `motion.div` başlangıçta görünmez ve 24px aşağıdadır (`initial`).
3. Öğe ekrana girince (`whileInView`) son haline (`opacity: 1, y: 0`) geçer.
4. `once: true`: animasyon bir kez oynar; yukarı kaydırınca tekrar gizlenmez.

## Kod üzerinden açıklama
```tsx
viewport={{ once: true, margin: "0px 0px -10% 0px" }}
```
`margin` alt kenarı %10 içeri çeker. Öğe ekranın en altına değdiği anda değil, biraz daha içeri girince başlar ve kullanıcı animasyonu gerçekten görür. Motion bunun için arka planda **IntersectionObserver** kullanır; tarayıcıya "bu öğe görünür alana girince haber ver" der. Her kaydırmada konum hesaplamaktan çok daha verimlidir.

```tsx
transition={{ duration: DURATION_SECONDS, ease: EASE_OUT, delay: index * STAGGER_SECONDS }}
```
`delay = index × 0.08 sn`: 1. öğe hemen, 2. öğe 80ms sonra, 3. öğe 160ms sonra... Buna **stagger** (kademeli giriş) denir. Değerler `tokens.css`'teki `--stagger`, `--duration-reveal` ve `--ease-out` ile aynıdır; Motion CSS değişkeni okuyamadığı için JavaScript sabiti olarak yazılmıştır.

## Kullanılan kavramlar
- **IntersectionObserver**, **Stagger**, **Declarative animation**
- **Progressive enhancement:** hareket bir ek katmandır, içerik onsuz da tam görünür.

## Bağlantılı dosyalar
- `MotionProvider.tsx`, `my-website-docs/decisions/006-motion.md`

## Dikkat
- JavaScript yüklenmeden önce içerik görünmez durumdadır (sunucu `opacity: 0` yazar). Bu yüzden Reveal yalnızca ilk ekranın **altındaki** içerik için kullanılır. İlk ekranda (hero) saf CSS olan `LineReveal` ve `FadeIn` kullanılır.
