# `src/components/motion/StickyStory.tsx`

> **Özet:** İki sütunlu anlatım: soldaki görsel yerinde sabit kalır, sağdaki adımlar akar. Ekranın ortasına gelen adım aktif olur ve soldaki görseli değiştirir.

## Ne işe yarar?
Karar 006'daki "sabitlenen anlatım" (Apple'ın ürün sayfalarındaki özellik anlatımları gibi). Ana sayfada "Planla → İzle → Yayınla", proje sayfasında "Sorun → Çözüm → Sonuç" bununla anlatılır.

## Nasıl çalışır? (adım adım)
1. Her adım bir `StoryStep`: üst etiket, isteğe bağlı başlık, metin ve o adımın görseli.
2. Bir **IntersectionObserver** kurulur. `rootMargin: "-50% 0px -50% 0px"` görünür alanı ekranın tam ortasındaki tek bir çizgiye daraltır. Bir adım bu çizgiyi kestiği anda "görünür" sayılır.
3. Görünür olan adımın sırası `activeIndex` state'ine yazılır.
4. Aktif adımın ve görselin üzerine `data-active` niteliği konur; CSS geçişi bundan yapılır (görsel belirir, diğer adımlar söner).
5. Sabitleme (sticky) tamamen CSS'tir: `position: sticky`.

## Kod üzerinden açıklama
```ts
if (storyRef.current) storyRef.current.dataset.enhanced = "true";
```
Pasif adımların soluklaşması yalnızca JavaScript çalıştıktan sonra başlar (`[data-enhanced]` seçicisi). JavaScript yüklenmezse bütün adımlar tam görünür. State yerine doğrudan DOM niteliği kullanıldı, çünkü bu bilginin render'a etkisi yok ve efekt içinde state değiştirmek gereksiz ikinci bir render yaratır.

```tsx
ref={(element) => { stepRefs.current[index] = element; }}
```
**Callback ref:** Birden çok elementin referansını bir dizide toplamak için. Observer bu dizideki her adımı izler.

```tsx
const Title = titleLevel;
...
{step.title && <Title className="h3">{step.title}</Title>}
<p className={step.title ? "muted" : "lead"}>{step.body}</p>
```
Başlık etiketi (`h2`/`h3`) dışarıdan seçilir; sayfanın başlık hiyerarşisi bozulmaz. Başlıksız adımlarda (proje hikâyesi) metin daha büyük (`lead`) yazılır.

```ts
return () => observer.disconnect();
```
**Effect cleanup:** Bileşen kaldırılınca gözlemci kapatılır, bellek sızıntısı olmaz.

## Kullanılan kavramlar
- **IntersectionObserver, rootMargin**
- **position: sticky**
- **Progressive enhancement, data attributes ile durum stillemek**
- **Callback ref, Effect cleanup**
- **Server → Client'a ReactNode geçirmek:** Görseller (`visual`) sunucuda çizilip istemci bileşenine hazır gelir.

## Bağlantılı dosyalar
- `StickyStory.module.css`
- `src/features/home/components/Story.tsx`, `src/features/projects/components/ProjectStory.tsx`

## Dikkat
- Soldaki görsel `aria-hidden`'dır; anlatım metinlerle yapılır. Görsele önemli bilgi konmamalıdır.
- Mobilde sabitleme kapalıdır (CSS), çünkü dar ekranda görsel metni örter (Karar 006).
