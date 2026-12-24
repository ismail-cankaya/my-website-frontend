# `src/features/contact/actions.ts`

> **Özet:** İletişim formu gönderilince sunucuda çalışan Server Action: bot kontrolü, doğrulama ve gönderim.

## Ne işe yarar?
**Server Action**, tarayıcıdan çağrılabilen ama yalnızca sunucuda çalışan bir fonksiyondur. Ayrı bir API ucu yazmadan form, sunucu kodunu doğrudan çalıştırır. Form JavaScript olmadan da çalışır: tarayıcı normal bir POST isteği gönderir, Next.js action'ı çalıştırıp sayfayı sonuçla birlikte döndürür (**progressive enhancement**).

## Kod üzerinden açıklama
```ts
"use server";
```
Dosyadaki bütün dışa açık fonksiyonlar Server Action olur. Kod tarayıcıya gönderilmez; tarayıcı yalnızca action'ın kimliğini bilir.

```ts
export async function submitContactForm(_previousState: ContactFormState, formData: FormData): Promise<ContactFormState>
```
`useActionState` ile kullanılan bir action iki parametre alır: önceki durum ve form verisi. Önceki durum burada gerekmez; `_` öneki "bilerek kullanılmıyor" demektir.

```ts
if (isLikelySpam(formData)) return SUCCESS_STATE;
```
Bota **başarılı** cevabı verilir: hata verilseydi bot tuzağı fark edip davranışını değiştirebilirdi. Mesaj ise hiçbir yere gitmez.

```ts
const validation = validateContactForm(values);
if (!validation.success) {
  return { status: "error", values, errors: validation.errors };
}
await deliverContactMessage(validation.data);
return SUCCESS_STATE;
```
Hata varsa yazılanlar ve hatalar geri döner; geçerliyse **temizlenmiş** veri (`validation.data`, boşlukları alınmış) gönderilir ve form boşaltılır.

## Phase 7c
Teslim sonucu artık denetlenir: başarısızsa yazılanlar formda kalır ve ziyaretçi uyarılır.

## Kullanılan kavramlar
- **Server Actions**, **Progressive enhancement**, **`useActionState` sözleşmesi**, **Never trust the client**

## Bağlantılı dosyalar
- `formState.ts`, `schema.ts`, `deliver.ts`, `components/ContactForm.tsx`, `actions.test.ts`
