# `src/features/posts/components/ArticleBody.test.tsx`

> **Özet:** Gövde çizicinin her blok tipini doğru elementle çizdiğini, HTML'i metin olarak gösterdiğini ve güvensiz bağlantıları engellediğini test eder.

## Ne test ediliyor?
1. Başlık `h2`, kalın metin `strong`, bağlantı doğru adresle, alıntı `blockquote`, iki liste maddesi, kod `pre` içinde, not kutusu `role="note"`, görsel açıklamalı `figure`.
2. `"<b>not bold</b>"` metni **metin olarak** görünür, kalın bir element oluşmaz (XSS koruması).
3. `javascript:alert(1)` bağlantısı `a` elementi olmaz; metin düz yazı olarak kalır.
4. `isSafeHref`: web, e-posta ve site içi adreslere izin verir; `javascript:`, `//` ve `/\` ile başlayanları reddeder (son ikisi `/` ile başlasa da başka siteye gider).

```ts
import { bold, bulletList, ... } from "../mock-data/builders";
```
Test gövdelerini sahte verideki kurucu fonksiyonlarla kurar: kısa ve okunur.

## Kullanılan kavramlar
- **Component test (Testing Library)**, **Security test (güvenlik testi)**, **Rol sorguları (`getByRole`)**

## Bağlantılı dosyalar
- `ArticleBody.tsx`, `RichText.tsx`, `../mock-data/builders.ts`
