# `src/components/motion/ScrollProgressContext.ts`

> **Özet:** Ekrana sabitlenen bir bölümün kaydırma ilerlemesini (0 → 1), içindeki hareket bileşenleriyle paylaşmak için bir React Context.

## Ne işe yarar?
`WordHighlight` normalde kendi paragrafının ekrandaki yerine bakarak ilerlemesini ölçer. Paragraf `FilmStrip` içinde ekrana sabitlendiğinde ise ekranda hiç hareket etmez, bu yüzden ölçecek bir şey kalmaz. Bu dosya, bölümün kendi ilerlemesini aşağıya taşır.

## Nasıl çalışır? (adım adım)
1. `createContext<MotionValue<number> | null>(null)`: varsayılan değer `null`, yani "sabitlenmiş bir bölümün içinde değilsin".
2. `FilmStrip`, `ScrollProgressProvider` ile ilerlemeyi verir.
3. `WordHighlight`, `useSharedScrollProgress()` ile okur. `null` gelirse eskisi gibi kendi ilerlemesini kullanır.

## Kod üzerinden açıklama
```ts
export const ScrollProgressProvider = ScrollProgressContext.Provider;
export function useSharedScrollProgress() { return useContext(ScrollProgressContext); }
```
Context nesnesinin kendisi dışarı verilmez. Yalnızca bir sağlayıcı ve bir okuma hook'u dışarı açılır. Bu küçük bir **encapsulation**: kullanan dosyalar Context'in nasıl kurulduğunu bilmek zorunda kalmaz.

İçinde bir `MotionValue` taşınır, sayının kendisi taşınmaz. Değer her karede değişse bile Context değişmez ve hiçbir bileşen yeniden çizilmez. Yalnızca Motion, stili doğrudan günceller.

## Kullanılan kavramlar
- **React Context / Provider pattern**, **Custom hook**, **Encapsulation**

## Bağlantılı dosyalar
- `FilmStrip.tsx` (sağlayıcı), `WordHighlight.tsx` (okuyucu)
