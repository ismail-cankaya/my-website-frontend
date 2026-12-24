# `src/components/layout/SiteHeader.tsx`

> **Özet:** Sayfanın üstüne sabitlenmiş menü çubuğu: logo, ana menü, dil değiştirici ve iletişim bağlantısı. Kaydırınca incelir. Küçük ekranlarda menü bir butonun arkasına toplanır.

## Ne işe yarar?
Sitede gezinmenin merkezidir. Durum tuttuğu (menü açık mı, sayfa kaydırıldı mı) ve tarayıcı olaylarını dinlediği için bir **Client Component**'tir.

## Nasıl çalışır? (adım adım)
1. `useScrolled()` sayfa kaydırıldıysa `true` döner; header'a `compact` sınıfı eklenir.
2. `isMenuOpen` state'i mobil menünün açık olup olmadığını tutar.
3. Menü açıkken bir effect, Escape tuşunu dinler ve `<html>`'e `data-menu-open` yazar (arka sayfanın kaymasını CSS durdurur).
4. Menü kapanınca effect'in cleanup fonksiyonu bunları geri alır.
5. Mobil menüdeki bir bağlantıya tıklanınca menü kapanır.

## Kod üzerinden açıklama
```tsx
useEffect(() => {
  if (!isMenuOpen) return;
  function closeOnEscape(event: KeyboardEvent) {
    if (event.key === "Escape") setIsMenuOpen(false);
  }
  document.documentElement.dataset.menuOpen = "true";
  window.addEventListener("keydown", closeOnEscape);
  return () => {
    delete document.documentElement.dataset.menuOpen;
    window.removeEventListener("keydown", closeOnEscape);
  };
}, [isMenuOpen]);
```
Effect yalnızca menü açıkken iş yapar (guard clause). Kapatınca cleanup her şeyi geri alır: dinleyici kalmaz, sayfa kaydırması geri gelir. Escape ile kapatma, açılır pencerelerde klavye kullanıcılarının beklediği standart davranıştır.

```tsx
<button
  aria-expanded={isMenuOpen}
  aria-controls={MOBILE_MENU_ID}
  aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
>
```
**ARIA** öznitelikleri ekran okuyucuya butonun durumunu anlatır: "Menüyü aç, düğme, daraltılmış". `aria-controls` butonun hangi bölümü açtığını bağlar. Butonda görünür metin yok (yalnızca çizgi ikonu); bu yüzden `aria-label` zorunludur.

```tsx
aria-current={pathname.startsWith(item.href) ? "page" : undefined}
```
Bulunduğun bölümün menü bağlantısı `aria-current="page"` alır. Ekran okuyucu "geçerli sayfa" der, CSS de bu bağlantının altını çizer. Stil için ayrı bir `active` sınıfı yerine erişilebilirlik özniteliğinin kendisi kullanılır; ikisi hiçbir zaman birbirinden kopmaz.

```tsx
<nav id={MOBILE_MENU_ID} ... hidden={!isMenuOpen}>
```
HTML `hidden` özniteliği menüyü hem görsel olarak hem ekran okuyuculardan gizler.

```tsx
{[...NAVIGATION_ITEMS, CONTACT_ITEM].map(...)}
```
Mobilde "İletişim" de menünün içine alınır. Spread (`...`) ile iki liste birleştirilir.

## Phase 7d–7e: kişisel site
"Haberler" yalnızca yayında haber varken menüdedir.

## Kullanılan kavramlar
- **Client Component**, **Custom hook**, **Controlled state**
- **ARIA (`aria-expanded`, `aria-controls`, `aria-current`)**, **Disclosure pattern**
- **Effect cleanup**

## Bağlantılı dosyalar
- `SiteHeader.module.css`, `LanguageSwitcher.tsx`, `src/lib/hooks/useScrolled.ts`
- `src/config/site.ts`: menü öğeleri
- `e2e/layout.spec.ts`: mobil menü testi

## Dikkat
- Bileşen ~150 satır sınırına yakındır. Mobil menü büyürse ayrı bir `MobileMenu` bileşenine bölünmelidir.
