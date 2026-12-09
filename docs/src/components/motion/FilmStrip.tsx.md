# `src/components/motion/FilmStrip.tsx`

> **Özet:** Ekrana sabitlenen (pinned) bir bölüm. Ziyaretçi bu bölümde kaydırdıkça ortadaki metin yerinde durup kelime kelime aydınlanır. Sağda iki sütun proje ekranı ters yönlere akar: soldaki yukarı, sağdaki aşağı. En soldaki dikey yazı hangi projede olunduğunu sayar ("02 / 04").

## Ne işe yarar?
Ana sayfanın ikinci bölümü (`Statement`) bunu kullanır: "nasıl çalışıyoruz" metniyle "ne yaptık" ekranları yan yana görünür. Animasyon kuralı gereği (`architecture.md`) hareketin tamamı burada. `Statement` yalnızca içeriği verir: metin, proje kutuları ve etiketler.

## Nasıl çalışır? (adım adım)
1. Dış kutu (`.section`) 380vh yüksekliğindedir. İçindeki `.pin` kutusu `position: sticky` ile ekranın üstüne yapışır. Bölüm boyunca kaydırılan ~280vh'lik mesafede içerik ekranda sabit kalır.
2. `useScroll({ target, offset: ["start start", "end end"] })` bu mesafeyi 0 → 1 arasında bir sayıya çevirir. 0: bölümün üstü ekranın üstüne değdi. 1: bölümün altı ekranın altına değdi.
3. **Metin:** Sabitlenen metin ekranda hareket etmediği için kendi kaydırma ilerlemesini ölçemez. Bu yüzden bölümün ilerlemesi bir **Context** ile içerideki `WordHighlight`'a verilir (`ScrollProgressContext.ts`). Metin bölümün %70'inde tamamen aydınlanmış olur (`TEXT_END`); son %30'da ziyaretçi metni rahatça okur.
4. **Sütunlar:** Her sütunda proje kutuları iki kez dizilir. Soldaki sütun `0% → -50%`, sağdaki `-50% → 0%` kayar. Yüzde, sütunun **kendi** yüksekliğine göredir. Sütun iki kopya içerdiği için %50 tam bir kopya demektir. Böylece JavaScript ile yükseklik ölçmeye gerek kalmaz.
5. **Sayaç:** İlerleme her değiştiğinde `getActiveIndex` (`filmStripMath.ts`) kaçıncı projede olunduğunu hesaplar.

## Kod üzerinden açıklama
```tsx
const textProgress = useTransform(scrollYProgress, [0, TEXT_END], [0, 1]);
...
<ScrollProgressProvider value={textProgress}>{children}</ScrollProgressProvider>
```
`children` sunucuda çizilir (`Statement` bir Server Component). İçindeki `WordHighlight` ise istemci bileşenidir ve Context'i okuyabilir. Bir istemci sağlayıcısının (Provider), sunucudan gelen çocuklara bu şekilde değer aktarması React'te desteklenir.

```tsx
const upY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
<motion.div data-motion className={styles.column} style={{ y: upY }}>
```
Motion birimli değerleri de ara değerlere bölebilir (**interpolation**): `"-12.5%"`, `"-25%"`… `data-motion`, hareket azaltıldığında `globals.css`'teki kuralın sütunu yerinde tutmasını sağlar.

```tsx
<ul className={styles.list} aria-label={label} inert={isCopy} data-copy={isCopy || undefined}>
```
Tekrar eden kopyalar yalnızca görüntü içindir. **`inert`** onları klavye odağından ve ekran okuyuculardan çıkarır. Böylece klavyeyle gezen biri her projeye bir kez ulaşır. Sağ sütunun iki kopyası da `inert`'tür; erişilebilir liste yalnızca soldaki ilk kopyadır (`listLabel` adını taşır).

```tsx
useMotionValueEvent(scrollYProgress, "change", (progress) => {
  setActiveIndex(getActiveIndex(progress, items.length));
});
```
Kaydırma her karede değişir, ama `setActiveIndex` aynı sayıyı tekrar verdiğinde React yeniden çizmez. Bölüm başına yalnızca 4 kez çizim olur.

## Kullanılan kavramlar
- **Sticky positioning (pinning):** Elemanın kaydırılan alan içinde bir noktaya yapışması.
- **Scroll-linked animation, MotionValue, Interpolation**
- **React Context:** Bir değeri ara bileşenlerden prop olarak geçirmeden alt bileşenlere ulaştırmak.
- **`inert` özniteliği:** Bir alanı etkileşimden ve erişilebilirlik ağacından çıkarır.
- **Separation of concerns:** Hareket burada, içerik `Statement`'ta.

## Bağlantılı dosyalar
- `FilmStrip.module.css`: sabitleme, düzen, telefon ve hareket azaltma
- `ScrollProgressContext.ts`, `WordHighlight.tsx`, `filmStripMath.ts`
- `src/features/home/components/Statement.tsx`: kullanan bölüm

## Dikkat / sık yapılan hatalar
- `.pin`'in herhangi bir üst elemanında `overflow: hidden` olursa `sticky` çalışmaz.
- Sütunların ekranı her zaman doldurması için bir kopyanın ekrandan uzun olması gerekir. Proje sayısı çok azalırsa (örneğin 2), kopya sayısını artırmak gerekir.
- Telefonda ve hareket azaltmada sabitleme kapalıdır (CSS). Bu yüzden sayaç ve sağ sütun orada gizlidir.
