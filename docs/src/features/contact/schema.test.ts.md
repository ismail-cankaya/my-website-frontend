# `src/features/contact/schema.test.ts`

> **Özet:** Form kurallarının geçerli mesajı kabul ettiğini, hatalı alanları doğru anahtarla bildirdiğini ve uzun metni reddettiğini test eder.

## Ne test ediliyor?
1. Geçerli mesaj kabul edilir; e-postanın etrafındaki boşluklar temizlenmiş olarak döner.
2. Boş ad, eksik e-posta, boş konu ve kısa mesaj aynı anda gönderilince her alan **kendi** anahtarını alır (`nameRequired`, `emailInvalid`, `subjectRequired`, `messageTooShort`).
3. 101 karakterlik ad `tooLong` ile reddedilir; diğer alanlar hata almaz.

## Kullanılan kavramlar
- **Unit test**, **Boundary testing (sınır değer testi)**

## Bağlantılı dosyalar
- `schema.ts`
