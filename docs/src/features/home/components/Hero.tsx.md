# `src/features/home/components/Hero.tsx`

> **Özet:** Ana sayfanın ilk ekranı: üst etiket, satır satır açılan büyük başlık, açıklama ve iki buton. Bütün metinler dil dosyalarından gelir.

## Ne işe yarar?
Ziyaretçinin ilk gördüğü alan. Yalnızca ana sayfaya ait olduğu için `components/` değil, `features/home/` altındadır. Mimari kural (**Feature-Based Architecture**): bir özelliğe ait her şey o özelliğin klasöründe durur; yalnızca birden çok yerde kullanılanlar `components/`'e çıkar.

## Nasıl çalışır? (adım adım)
1. "home" çevirileri sunucuda alınır.
2. Üst etiket hemen belirir (`FadeIn`, gecikmesiz).
3. Başlığın üç satırı `LineReveal` ile 200/320/440ms gecikmelerle açılır.
4. Açıklama ve butonlar 650ms sonra belirir (`FadeIn delay={650}`); göz önce başlığı okur.

## Kod üzerinden açıklama
```tsx
const titleLines = [t("titleLines.first"), t("titleLines.second"), t("titleLines.third")];
```
Başlık satırları çeviri dosyasında ayrı ayrı tutulur, çünkü satır bölünmesi dile göre değişir. Türkçede "Yazılımı, / ölçeğe göre / inşa ediyoruz.", İngilizcede "We build / software / at scale." Tek bir metni otomatik bölmek her iki dilde de iyi sonuç vermezdi.

```tsx
const CONTENT_DELAY_MS = 650;
```
Sihirli sayı (**magic number**) yerine adlandırılmış sabit: okuyan kişi 650'nin ne olduğunu adından anlar.

```tsx
<ButtonLink href="/projects">{t("primaryAction")}</ButtonLink>
<ButtonLink href="/contact" variant="ghost">{t("secondaryAction")}</ButtonLink>
```
Birincil eylem kobalt, ikincil eylem çerçeveli: ekranda tek bir baskın buton olur (Karar 002: kobalt az ve bilinçli kullanılır).

## Kullanılan kavramlar
- **Feature-Based Architecture**, **Server Component**, **Composition**
- **Named constants (magic number'dan kaçınma)**, **Visual hierarchy**

## Bağlantılı dosyalar
- `Hero.module.css`, `src/components/motion/LineReveal.tsx`, `FadeIn.tsx`
- `src/components/ui/Button.tsx`, `src/messages/*.json` (`home`)

## Dikkat
- "Projeleri incele" ve "Bize ulaşın" sayfaları Phase 3'te yazılacak; şimdilik 404 sayfasına gider.
