# `src/features/home/components/Hero.tsx`

> **Özet:** Ana sayfanın ilk ekranı: üst etiket, satır satır açılan büyük başlık, açıklama ve iki buton. Sayfa kaydırılınca içerik küçülüp solarak sahneyi bir sonraki bölüme bırakır.

## Ne işe yarar?
Ziyaretçinin ilk gördüğü alan. Yalnızca ana sayfaya ait olduğu için `components/` değil, `features/home/` altındadır. Mimari kural (**Feature-Based Architecture**): bir özelliğe ait her şey o özelliğin klasöründe durur; yalnızca birden çok yerde kullanılanlar `components/`'e çıkar.

## Nasıl çalışır? (adım adım)
1. "home" çevirileri sunucuda alınır.
2. Üst etiket hemen belirir (`FadeIn`, gecikmesiz).
3. Başlığın üç satırı `LineReveal` ile 200/320/440ms gecikmelerle açılır.
4. Açıklama ve butonlar 650ms sonra belirir (`FadeIn delay={650}`); göz önce başlığı okur.
5. **Phase 3a:** Bütün içerik `HeroParallax` ile sarılıdır. Kaydırınca %92'ye küçülür, 60px yukarı kayar ve solar.

## Kod üzerinden açıklama
```tsx
<HeroParallax>
  <FadeIn>...</FadeIn>
  <LineReveal ... />
  ...
</HeroParallax>
```
İki katman hareket iç içe çalışır: açılış animasyonları **CSS** ile (JavaScript yüklenmeden de oynar), kaydırma efekti **Motion** ile (JavaScript gelince eklenir). Dış katman yalnızca `transform` ve `opacity` değiştirdiği için içteki animasyonları bozmaz.

```tsx
const titleLines = [t("titleLines.first"), t("titleLines.second"), t("titleLines.third")];
```
Başlık satırları çeviri dosyasında ayrı ayrı tutulur, çünkü satır bölünmesi dile göre değişir.

```tsx
const CONTENT_DELAY_MS = 650;
```
Sihirli sayı (**magic number**) yerine adlandırılmış sabit.

```tsx
<ButtonLink href="/projects">{t("primaryAction")}</ButtonLink>
```
`href` iç addır; Türkçede `/tr/projeler`, İngilizcede `/en/projects` olarak yazılır (`routing.ts`).

## Kullanılan kavramlar
- **Feature-Based Architecture**, **Server Component**, **Composition**
- **Progressive enhancement:** CSS ile açılış + JavaScript ile kaydırma efekti
- **Named constants**, **Visual hierarchy**

## Bağlantılı dosyalar
- `Hero.module.css`, `src/components/motion/HeroParallax.tsx`, `LineReveal.tsx`, `FadeIn.tsx`
- `src/components/ui/Button.tsx`, `src/messages/*.json` (`home`)

## Dikkat
- "Bize ulaşın" (iletişim) sayfası Phase 3b'de yazılacak; şimdilik 404 sayfasına gider.
