# `src/features/contact/actions.test.ts`

> **Özet:** Server Action'ın geçerli mesajı ilettiğini, hatalı mesajda yazılanları koruduğunu ve botları sessizce durdurduğunu test eder.

## Nasıl çalışır?
```ts
vi.mock("./deliver", () => ({ deliverContactMessage: vi.fn() }));
```
Gönderim fonksiyonu sahte bir **spy** ile değiştirilir: test "çağrıldı mı, neyle çağrıldı?" sorusunu sorabilir. Phase 7c'de gerçek gönderim gelse de bu testler ağ isteği yapmaz.

```ts
function createFormData(fields: Record<string, string>): FormData { ... }
```
Tarayıcının göndereceği form verisini testte kurar. Server Action sıradan bir async fonksiyondur; doğrudan çağrılarak test edilebilir.

## Ne test ediliyor?
1. Geçerli mesaj → `success`, form boşalır, `deliverContactMessage` doğru veriyle çağrılır.
2. Hatalı e-posta → `error`, yazılanlar aynen döner, yalnızca e-posta hatası var, gönderim **yapılmaz**.
3. Bal küpü dolu → `success` görünür ama gönderim **yapılmaz**.

## Phase 7c
Teslim edilemeyen mesajın formda kaldığı test edilir.

## Kullanılan kavramlar
- **Mocking / spy (`vi.fn`)**, **Unit test**, **Test helper**

## Bağlantılı dosyalar
- `actions.ts`, `deliver.ts`, `formState.ts`
