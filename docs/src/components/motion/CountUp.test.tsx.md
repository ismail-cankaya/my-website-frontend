# `src/components/motion/CountUp.test.tsx`

> **Özet:** CountUp'ın hareket azaltıldığında son değeri hemen gösterdiğini ve ekran okuyucuya yalnızca son değeri verdiğini test eder.

## Nasıl çalışır?
```ts
vi.mock("motion/react", () => ({
  animate: vi.fn(),
  useInView: () => true,
  useReducedMotion: () => true,
}));
```
`motion/react` modülü test için sahtesiyle değiştirilir: "sayı ekranda" ve "kullanıcı hareketi azalttı". `animate` bir **spy**'dır (`vi.fn()`): çağrılıp çağrılmadığı kontrol edilebilir.

## Ne test ediliyor?
1. `%99,9` iki kopyada da (görünen + gizli) yazılı ve `animate` **hiç çağrılmadı**.
2. Görünen kopya `aria-hidden="true"`, okunan kopya `visually-hidden` sınıflı ve son değeri taşıyor.

## Kullanılan kavramlar
- **Mocking:** Bağımlılığı kontrollü bir sahtesiyle değiştirmek.
- **Spy / `vi.fn()`**
- **Testing Library:** Bileşeni kullanıcının göreceği haliyle sorgulamak (`getAllByText`).

## Bağlantılı dosyalar
- `CountUp.tsx`

## Dikkat
- jsdom'da IntersectionObserver ve gerçek kaydırma yoktur; sayma animasyonunun kendisi Playwright ile (`e2e/home.spec.ts`) gerçek tarayıcıda test edilir.
