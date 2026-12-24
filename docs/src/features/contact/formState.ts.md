# `src/features/contact/formState.ts`

> **Özet:** Formun gönderimden sonraki durumu (state), başlangıç değeri, FormData okuma ve bal küpü (honeypot) kontrolü.

## Ne işe yarar?
Server Action ile form bileşeni aynı şekli konuşur. Bu tipler ve yardımcılar `actions.ts` içinde olamaz: `"use server"` dosyası yalnızca async fonksiyon dışa açabilir.

## Kod üzerinden açıklama
```ts
export type ContactFormState = {
  status: "idle" | "success" | "error";
  values: ContactFormValues;
  errors: ContactErrors;
};
```
- `status`: henüz gönderilmedi / başarılı / hatalı.
- `values`: hata durumunda ziyaretçinin yazdıkları geri gönderilir; React gönderimden sonra formu boşalttığı için form bunlarla yeniden doldurulur.

```ts
export const HONEYPOT_FIELD = "website";

export function isLikelySpam(formData: FormData): boolean {
  return readText(formData, HONEYPOT_FIELD).trim() !== "";
}
```
**Honeypot (bal küpü):** insanların görmediği bir alan. Botlar gördükleri her alanı doldurur; bu alan doluysa mesaj bir bottan gelmiştir. CAPTCHA'ya göre ziyaretçiyi hiç rahatsız etmez.

```ts
function readText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}
```
`formData.get` alan yoksa `null`, dosya alanıysa `File` döndürür. Form yalnızca metinle çalışır; diğer her şey boş metin sayılır (**type narrowing** ile).

## Phase 7c
Durumlara `tooMany` ve `failed` eklendi. `LOCALE_FIELD` gizli alanı sayfanın dilini taşır; tanınmayan değer varsayılan dile düşer.

## Kullanılan kavramlar
- **Form state**, **Honeypot spam koruması**, **FormData API**, **Type narrowing (`typeof`)**

## Bağlantılı dosyalar
- `actions.ts`, `components/ContactForm.tsx`, `schema.ts`
