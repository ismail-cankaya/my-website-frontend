# `src/lib/i18n/request.ts`

> **Özet:** Sunucuda her sayfa üretilirken çalışır: sayfanın dilini belirler ve o dilin metin dosyasını (`messages/tr.json` veya `en.json`) yükler.

## Ne işe yarar?
`getTranslations("home")` veya `useTranslations("navigation")` çağrıldığında next-intl metinleri bu dosyanın döndürdüğü yapılandırmadan alır. `next.config.ts` bu dosyayı eklentiye tanıtır.

## Nasıl çalışır? (adım adım)
1. `next/root-params`'tan adresteki dil okunur (`/tr/...` → `"tr"`).
2. Değer geçerli bir dil değilse varsayılan dil kullanılır.
3. O dilin JSON dosyası **dinamik import** ile yüklenir.
4. `{ locale, messages }` döndürülür.

## Kod üzerinden açıklama
```ts
import { locale as getRootLocale } from "next/root-params";
const requestedLocale = await getRootLocale();
```
**Root params**, Next.js 16'nın yeni özelliğidir. Kök layout `app/[locale]/` içinde olduğu için `locale` bir "kök parametre"dir ve herhangi bir sunucu kodundan okunabilir. Eski yöntemde her sayfada `setRequestLocale(locale)` çağırmak gerekiyordu; next-intl bu yöntemi artık kullanımdan kaldırdı.

```ts
const messages = (await import(`../../messages/${locale}.json`)).default;
```
Dinamik import, yalnızca gereken dilin dosyasını yükler. Türkçe sayfa üretilirken İngilizce metinler belleğe alınmaz.

## Kullanılan kavramlar
- **Root params:** Kök layout'un üstündeki dinamik adres parçaları.
- **Dynamic import:** Modülün çalışma anında, gerektiğinde yüklenmesi.
- **Fallback (yedek değer):** Geçersiz durumda varsayılan dile düşmek.

## Bağlantılı dosyalar
- `next.config.ts`, `src/lib/i18n/routing.ts`, `src/messages/*.json`

## Admin paneli (Phase 6)
```ts
if (requestedLocale === undefined) {
  return { locale: DEFAULT_LOCALE, messages: await loadAdminMessages() };
}
```
`/admin` sayfaları `[locale]` klasörünün dışında, kendi kök layout'larıyla durur; adreslerinde dil yoktur, bu yüzden `next/root-params`'ın `locale()`'i orada `undefined` döner. Panel yalnızca Türkçedir: sitenin Türkçe metinlerine panelin kendi metinleri (`messages/admin.tr.json`) `admin` anahtarıyla eklenir. Site sayfaları bu dala hiç girmez, yani panel metinleri sitenin tarayıcıya giden mesajlarına karışmaz.
