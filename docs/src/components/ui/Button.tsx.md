# `src/components/ui/Button.tsx`

> **Özet:** Sitenin buton bileşenleri. `Button` sayfa içi işlemler için gerçek bir `<button>`, `ButtonLink` ise başka sayfaya giden ama buton görünümlü bir bağlantıdır. İkisi de `primary` (kobalt) veya `ghost` (çerçeveli), normal veya küçük boyutta olabilir.

## Ne işe yarar?
Hero'daki "Projeleri incele", 404'teki "Ana sayfaya dön" ve ileride form gönder düğmeleri bu bileşenleri kullanır. Görünüm tek yerde tanımlıdır.

**Neden iki bileşen?** HTML'de anlam önemlidir. Başka sayfaya giden öğe bağlantıdır (`<a>`): sağ tıkla "yeni sekmede aç" çalışır ve ekran okuyucu "bağlantı" der. Formu gönderen öğe ise butondur (`<button>`). Görünümleri aynı olsa da etiketleri farklı olmalıdır.

## Nasıl çalışır? (adım adım)
1. `getButtonClassName` varyant ve boyuta göre sınıf adlarını birleştirir.
2. `Button` bu sınıflarla `<button>` render eder.
3. `ButtonLink` aynı sınıflarla dile duyarlı `Link` render eder.

## Kod üzerinden açıklama
```ts
function getButtonClassName({ variant = "primary", size = "default" }: ButtonStyleProps, extra?: string) {
  return [styles.button, styles[variant], size === "small" && styles.small, extra]
    .filter(Boolean)
    .join(" ");
}
```
Sınıfları bir diziye koyar. `size === "small" && styles.small` ifadesi koşul yanlışsa `false` üretir, `filter(Boolean)` ise `false` ve `undefined` değerlerini atar. Sonuç ör. `"button primary small"`. Ortak mantık tek fonksiyonda toplanır (**DRY: Don't Repeat Yourself**).

```ts
type ButtonProps = ComponentProps<"button"> & ButtonStyleProps;
```
`ComponentProps<"button">` normal bir `<button>`'ın alabildiği bütün özellikleri (`onClick`, `disabled`, `aria-label`...) verir. `&` ile bizim özelliklerimiz eklenir. Böylece bileşen gerçek bir buton gibi kullanılabilir.

```ts
export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps) {
```
- `type = "button"`: HTML'de bir form içindeki butonun varsayılan tipi `submit`'tir. Bu, "menüyü aç" butonuna basınca formun gönderilmesi gibi sürpriz hatalara yol açar. Varsayılanı güvenli tarafa çekiyoruz; formu gönderen buton `type="submit"` diye açıkça yazılır.
- `...rest` (**rest/spread**): tanımlamadığımız bütün özellikler olduğu gibi `<button>`'a geçer.

## Phase 7b: yüklenen görseller
`ButtonAnchor` eklendi: site dışındaki adresler ve dosyalar için düğme görünümlü düz bağlantı.

## Kullanılan kavramlar
- **Semantic HTML**, **Composition**, **Variant pattern**
- **DRY**, **Rest/spread props**, **Safe defaults**

## Bağlantılı dosyalar
- `Button.module.css`: görünüm
- `Button.test.tsx`: testler
- `src/lib/i18n/navigation.ts`: `Link`

## Dikkat
- Başka sayfaya giden öğede `Button` + `router.push` kullanılmaz; `ButtonLink` kullanılır.
