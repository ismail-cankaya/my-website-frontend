# `src/components/motion/LineReveal.module.css`

> **Özet:** Satır açılma efektinin CSS'i: maske, yukarı kayma animasyonu ve satırlar arası gecikme.

## Kod üzerinden açıklama
```css
.line { display: block; overflow: hidden; padding-bottom: 0.08em; }
```
`overflow: hidden` maskeyi oluşturur: kutunun dışına taşan metin görünmez. `padding-bottom`, "g, ş, ç" gibi harflerin alta sarkan kuyruklarının kesilmemesi için küçük bir pay bırakır.

```css
.text {
  animation: rise var(--duration-line) var(--ease-out) both;
  animation-delay: calc(200ms + var(--line-index) * 120ms);
}
```
- `--duration-line` = 1100ms, `--ease-out` = yumuşak duruş.
- `both` (**animation-fill-mode**): animasyon başlamadan önce ilk karede (gizli), bittikten sonra son karede (görünür) kalır. Olmasaydı metin gecikme süresi boyunca bir an görünür, sonra kaybolup yeniden gelirdi.
- Gecikme: 1. satır 200ms, 2. satır 320ms, 3. satır 440ms.

```css
@keyframes rise {
  from { transform: translateY(110%); }
  to   { transform: translateY(0); }
}
```
**Keyframes**, animasyonun başlangıç ve bitiş durumlarıdır. Yalnızca `transform` değiştiği için animasyon akıcıdır.

Hareket azaltma: `globals.css` bütün animasyon sürelerini 0 yapar; metin anında son konumunda görünür.

## Kullanılan kavramlar
- **CSS keyframe animation**, **animation-fill-mode**, **Stagger with calc()**

## Bağlantılı dosyalar
- `LineReveal.tsx`, `src/styles/globals.css`
