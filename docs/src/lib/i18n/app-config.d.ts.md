# `src/lib/i18n/app-config.d.ts`

> **Özet:** Sadece tip bilgisi içeren bir dosya. next-intl'e dillerimizi ve metin anahtarlarımızı tanıtır; yanlış yazılmış bir anahtar (`t("hero.titel")`) derlemede hata verir.

## Ne işe yarar?
Metinler JSON dosyalarında durur. Tipler olmasaydı `t("navigation.projcts")` gibi bir yazım hatası ancak sayfada boş metin görünce fark edilirdi. Bu dosya sayesinde editör anahtarları otomatik tamamlar ve hata anında görünür.

## Kod üzerinden açıklama
```ts
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof LOCALES)[number];
    Messages: typeof messages;
  }
}
```
- **`.d.ts` dosyası:** "declaration file". Çalışan kod içermez, yalnızca tip bildirir.
- **`declare module`** ile next-intl'in kendi tip tanımına ekleme yaparız. Buna **module augmentation** (modül genişletme) denir.
- `typeof messages`: Türkçe JSON dosyasının yapısından otomatik tip üretilir. İngilizce dosyada eksik anahtar varsa çalışma anında fark edilir; Türkçe dosya "ana" dosyadır.

## Kullanılan kavramlar
- **Declaration file**, **Module augmentation**, **Interface merging**

## Bağlantılı dosyalar
- `src/messages/tr.json`, `src/lib/i18n/routing.ts`

## `admin` metinleri (Phase 6)
```ts
Messages: typeof messages & { admin: typeof adminMessages };
```
Panel metinleri `messages/admin.tr.json`'dadır ve yalnızca `/admin` ağacında yüklenir (`request.ts`). Tipe eklenmesi, panelde `t("admin.login.submit")` gibi anahtarların yazım hatasını derleme anında yakalar. Site sayfalarında `admin.*` anahtarı tipte görünür ama çalışma anında yüklenmez; site kodunda kullanılmaz.
