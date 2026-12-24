# `src/features/contact/components/ContactForm.tsx`

> **Özet:** İletişim formu: alanlar, gizli bal küpü, gönder butonu ve sonucu duyuran durum mesajı.

## Ne işe yarar?
Server Action'a bağlı, erişilebilir bir form. JavaScript varsa sayfa yenilenmeden gönderilir; yoksa normal bir form gibi çalışır (uçtan uca testte ikisi de denenir).

## Kod üzerinden açıklama
```tsx
"use client";
const [state, formAction, isPending] = useActionState(submitContactForm, INITIAL_CONTACT_STATE);
```
**useActionState** (React 19): formun action'ını sarar ve üç şey verir: action'ın son cevabı (`state`), forma verilecek action (`formAction`) ve gönderimin sürüp sürmediği (`isPending`). Bileşen etkileşimli olduğu için istemci bileşenidir.

```tsx
<form action={formAction} noValidate ...>
```
- `action={formAction}`: form gönderilince Server Action çalışır.
- `noValidate`: tarayıcının kendi hata balonları kapatılır; hatalar her dilde ve her tarayıcıda aynı görünsün diye mesajları sunucu verir. `required` ve `type="email"` yine yazılır: klavye düzeni ve ekran okuyucu için anlam taşırlar.

```tsx
function fieldProps(field: ContactField) {
  const errorKey = state.errors[field];
  return { name: field, defaultValue: state.values[field], error: errorKey ? t(`errors.${errorKey}`) : undefined };
}
```
React 19, action bittikten sonra formu boşaltır (form reset). `defaultValue` hata durumunda yazılanları geri koyar, başarıdan sonra boş değerler gelir. Hata anahtarı burada ziyaretçinin diline çevrilir.

```tsx
<div className={styles.honeypot} aria-hidden="true">
  <label>{t("form.honeypot")}<input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" /></label>
</div>
```
Bal küpü ekran dışına taşınır, ekran okuyucudan gizlenir (`aria-hidden`), Tab ile ulaşılamaz (`tabIndex={-1}`) ve tarayıcı otomatik doldurmaz. Yalnızca botlar doldurur.

```tsx
<Button type="submit" disabled={isPending}>{isPending ? t("form.pending") : t("form.submit")}</Button>
<p role="status" ...>
```
- Gönderim sürerken buton kapanır: çift tıklamayla iki mesaj gitmez.
- `role="status"`: **canlı bölge** (live region). İçeriği değişince ekran okuyucu odağı taşımadan duyurur ("Teşekkürler, mesajınız bize ulaştı").

## Phase 7c
Teslim hatası iletileri, gizli dil alanı ve gizlilik sayfasına bağlantı eklendi.

## Kullanılan kavramlar
- **`useActionState`**, **Server Actions + progressive enhancement**, **Controlled vs uncontrolled inputs (`defaultValue`)**
- **ARIA live region (`role="status"`)**, **Honeypot**

## Bağlantılı dosyalar
- `ContactForm.module.css`, `../actions.ts`, `../formState.ts`, `src/components/ui/TextField.tsx`, `e2e/contact.spec.ts`
