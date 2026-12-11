# `src/components/ui/Button.module.css`

> **Özet:** Butonların görünümü: hap şeklinde köşeler, kobalt veya çerçeveli varyant, üzerine gelince koyulaşma, basınca hafif küçülme, devre dışı halinde soluklaşma.

## Nasıl çalışır?
Bu bir **CSS Module** dosyasıdır. Buradaki `.button` sınıfı derlemede `Button_button__x7f2a` gibi benzersiz bir ada dönüşür. Başka bir dosyadaki `.button` ile çakışmaz. Bileşen sınıfı `styles.button` diye kullanır.

## Kod üzerinden açıklama
```css
.button:active { transform: scale(0.98); }
```
Basıldığı anda %98'e küçülür: fiziksel bir tuşa basma hissi. Karar 006'daki mikro etkileşimlerden biri.

```css
transition:
  background-color var(--duration-fast) var(--ease-out),
  transform var(--duration-fast) var(--ease-out);
```
Yalnızca renk ve `transform` canlandırılır. `transform` ve `opacity` tarayıcının ekran kartında hesaplanır, sayfa düzenini yeniden hesaplatmaz; bu yüzden akıcıdır (60 fps).

```css
.button:disabled,
.button[aria-disabled="true"] { opacity: 0.4; pointer-events: none; }
```
Devre dışı buton soluk görünür ve tıklanamaz. `aria-disabled="true"` da aynı görünür: odağı bırakmaması gereken butonlar (panelin işlem çubuğu) `disabled` yerine bunu kullanır; tıklamayı yok saymak bileşenin işidir.

```css
.ghost:hover { background-color: var(--color-card); }
```
Çerçeveli buton, üzerine gelince temanın kart rengine dolar. Lacivert temada koyu, kum temada açık olur; tek kural iki temada da doğru çalışır.

## Kullanılan kavramlar
- **CSS Modules (scoped CSS)**, **Micro-interactions**, **Compositor-only animations**

## Bağlantılı dosyalar
- `Button.tsx`, `src/styles/tokens.css`
