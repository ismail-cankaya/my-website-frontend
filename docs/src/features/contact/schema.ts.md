# `src/features/contact/schema.ts`

> **Özet:** İletişim formunun kuralları (Zod şeması) ve bu kurallarla formu doğrulayan fonksiyon.

## Ne işe yarar?
Karar 2-A: mesaj **sunucuda** doğrulanır. Tarayıcıdaki kontroller atlatılabilir (JavaScript kapatılır, istek elle gönderilir); sunucu asla gelen veriye güvenmez. Kurallar bir kez, burada yazılır.

## Kod üzerinden açıklama
```ts
export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "nameRequired" }).max(100, { error: "tooLong" }),
  email: z.string().trim().max(200, { error: "tooLong" }).pipe(z.email({ error: "emailInvalid" })),
  ...
});
```
- **Zod**: veri şeması kütüphanesi. Şema hem kuralları hem tipi tanımlar.
- `.trim()`: baştaki ve sondaki boşluklar silinir; yalnızca boşluktan oluşan bir ad "boş" sayılır.
- `.pipe(z.email(...))`: önce boşluklar temizlenir, **sonra** temizlenmiş metin e-posta olarak kontrol edilir.
- `max(...)`: çok uzun metinler reddedilir; sunucuya devasa veri gönderilmesini önler.
- Hata mesajları metin değil, **çeviri anahtarıdır** (`"emailInvalid"`). Sunucu dili bilmek zorunda kalmaz; form anahtarı ziyaretçinin dilinde gösterir.

```ts
export type ContactMessage = z.infer<typeof contactSchema>;
```
Tip şemadan **türetilir** (`z.infer`): kural ile tip hiçbir zaman birbirinden ayrışmaz.

```ts
export function validateContactForm(values): ContactValidation {
  const result = contactSchema.safeParse(values);
  if (result.success) return { success: true, data: result.data };
  const { fieldErrors } = z.flattenError(result.error);
  ...
}
```
- `safeParse`: hata fırlatmaz, sonucu döndürür.
- `z.flattenError`: hataları alan adına göre gruplar (`{ email: ["emailInvalid"] }`). Her alanın yalnızca **ilk** hatası gösterilir; kullanıcı aynı anda tek sorunla uğraşır.
- `toErrorKey`: beklenmeyen bir mesaj gelirse (ör. alan hiç gönderilmemişse) genel `"invalid"` anahtarına düşer; ekranda çevrilmemiş bir metin çıkmaz.

## Kullanılan kavramlar
- **Schema validation (Zod)**, **Type inference (`z.infer`)**, **Server-side validation**, **Never trust the client**

## Bağlantılı dosyalar
- `schema.test.ts`, `actions.ts`, `formState.ts`, `src/messages/*.json` (`contact.errors`)
