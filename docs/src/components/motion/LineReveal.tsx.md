# `src/components/motion/LineReveal.tsx`

> **Özet:** Büyük başlığı satır satır, her satırı bir maskenin altından yukarı kaydırarak açar. Saf CSS ile çalışır; JavaScript gerekmez.

## Ne işe yarar?
Hero başlığı ("Yazılımı, / ölçeğe göre / inşa ediyoruz.") sayfa açılırken bu efektle gelir (Karar 006). İlk ekranda olduğu için JavaScript'i beklemeden çalışmalıdır; yoksa sayfa bir an boş başlıkla görünürdü.

## Nasıl çalışır? (adım adım)
1. Her satır iki `span` ile sarılır: dıştaki **maske** (taşanı gizler), içteki **metin**.
2. Metin başlangıçta maskenin altındadır (`translateY(110%)`), yani görünmez.
3. CSS animasyonu metni yerine kaydırır.
4. Her satır bir öncekinden 120ms sonra başlar.

## Kod üzerinden açıklama
```tsx
export function LineReveal({ lines, as: Tag = "h1", className }: LineRevealProps) {
```
`as` prop'u hangi HTML etiketinin kullanılacağını seçer (`h1`, `h2`, `p`). `as: Tag` yeniden adlandırmadır; JSX'te bileşen adı büyük harfle başlamalıdır (`<Tag>`). Bu, **polymorphic component** tekniğidir: aynı görünüm, doğru anlamsal etiket.

```tsx
<span className={styles.text} style={{ "--line-index": index } as CSSProperties}>
  {line}{" "}
</span>
```
- Satır sırası CSS'e değişken olarak aktarılır; gecikmeyi CSS hesaplar.
- `as CSSProperties`: React'in tip tanımı özel CSS değişkenlerini (`--line-index`) bilmez; TypeScript'e "bu geçerli bir stil" deriz.
- `{" "}`: satırlar ayrı blok olduğu için ekran okuyucular kelimeleri bitiştirebilir ("Yazılımı,ölçeğe"). Sondaki boşluk bunu önler.

**Neden Server Component?** Dosyada `"use client"` yok. Bileşen sunucuda HTML olarak üretilir, tarayıcıya JavaScript gönderilmez. Animasyonu CSS yapar.

## Kullanılan kavramlar
- **Server Component**, **Polymorphic component (`as` prop)**
- **CSS custom properties from JS**, **Masking with overflow**

## Bağlantılı dosyalar
- `LineReveal.module.css`, `src/features/home/components/Hero.tsx`

## Dikkat
- `key={line}` kullanılıyor; aynı başlıkta iki satır birebir aynı metne sahip olursa React uyarı verir. Böyle bir durumda key `index` ile birleştirilmelidir.
