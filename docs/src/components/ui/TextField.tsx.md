# `src/components/ui/TextField.tsx`

> **Özet:** Etiketli metin kutusu (tek satır veya çok satır), isteğe bağlı ipucu ve hata mesajıyla.

## Ne işe yarar?
Tasarım sisteminin form alanıdır (prototip `components.html`, "Form alanları"). İlk kullanıcısı iletişim formu; Phase 6'da admin panelinin formları da bunu kullanacak.

## Kod üzerinden açıklama
```tsx
type TextFieldProps = { label: string; error?: string; hint?: string } &
  (({ multiline?: false } & InputProps) | ({ multiline: true } & TextAreaProps));
```
**Discriminated union** ile props: `multiline` verilmezse `<input>`'un bütün özellikleri (`type`, `autoComplete`...), `multiline` verilirse `<textarea>`'nın özellikleri (`rows`...) kabul edilir. Yanlış birleşim (ör. `multiline` ile `type="email"`) derlemede hata verir.

```tsx
const id = useId();
...
<label htmlFor={id}>{label}</label>
<input id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy} />
```
- `useId`: sunucuda ve tarayıcıda aynı çıkan benzersiz kimlik (hydration uyuşmazlığı olmaz). Etiket bu kimlikle kutuya bağlanır: etikete tıklayınca kutu odaklanır, ekran okuyucu kutunun adını okur.
- `aria-invalid`: hatalı alanı ekran okuyucuya bildirir; CSS de kırmızı kenarlığı bu nitelikle verir (tek kaynak).
- `aria-describedby`: ipucu ve hata metni kutuya bağlanır; kutu odaklanınca okunur ("Geçerli bir e-posta adresi yazın").

```tsx
function withoutMultiline<Props extends { multiline?: boolean }>(props: Props) { ... }
```
`multiline` yalnızca hangi elementin çizileceğini seçer; HTML'e geçmemelidir (React bilinmeyen niteliğe uyarı verir). **Generic** fonksiyon, gelen props'un tipini koruyarak bu alanı çıkarır.

## Kullanılan kavramlar
- **Discriminated union props**, **`useId`**, **Generics**
- **Accessible forms: `label`/`htmlFor`, `aria-invalid`, `aria-describedby`**

## Bağlantılı dosyalar
- `TextField.module.css`, `src/features/contact/components/ContactForm.tsx`
