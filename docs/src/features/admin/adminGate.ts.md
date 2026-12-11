# `src/features/admin/adminGate.ts`

> **Özet:** Admin panelinin ilk kapısının kuralları: hangi adres panel, hangisi önizleme; çerezsiz gelen ziyaretçi nereye yönlendirilir; giriş sonrası `?next=` ile hangi adrese dönülmesine izin verilir.

## Ne işe yarar?
`proxy.ts` her sayfa isteğinden önce `getAdminGateRedirect`'i çağırır. Kurallar saf fonksiyonlar olarak burada durur, böylece Next.js'siz birim testiyle sınanır.

| Fonksiyon | Ne yapar |
|---|---|
| `isAdminPath(p)` | `/admin` ya da `/admin/…` mi? (`/administrator` değil) |
| `isPreviewPath(p)` | `/tr/preview/…` ya da `/en/preview/…` mi? |
| `getLoginPath(next)` | `/admin/login?next=<kodlanmış adres>` |
| `getAdminGateRedirect(p, hasSession)` | yönlendirilecek adres ya da `null` |
| `safeNextPath(value)` | `?next=` değerini güvenli bir panel adresine çevirir |

## Nasıl çalışır? (adım adım)
`getAdminGateRedirect`:
1. `/admin` ve `/admin/` → `/admin/projects` (panelin ana sayfası).
2. Giriş sayfası hiç yönlendirilmez (yoksa sonsuz döngü olurdu).
3. Panel ya da önizleme adresi + çerez yok → giriş sayfası, dönüş adresi `next`'te.
4. Aksi → `null` (istek devam eder).

## Kod üzerinden açıklama
```ts
function leavesTheSite(path: string): boolean {
  return path.includes("//") || path.includes("\\");
}
```
**Open redirect** açığına karşı: biri admin'e `…/admin/login?next=//evil.com` bağlantısı gönderirse, giriş sonrası tarayıcı `//evil.com`'u "başka site" olarak okur ve oraya gider (sahte bir giriş sayfası gösterip şifre çalmak için klasik yol). Tarayıcılar `/\evil.com`'u da aynı biçimde okur. `safeNextPath` bu yüzden yalnızca `/admin…` ya da `/tr|en/preview/…` ile başlayan, `//` ve `\` içermeyen yolları kabul eder; gerisi `/admin/projects` olur.

## Kullanılan kavramlar
- **Open redirect:** bir sitenin, dışarıdan verilen adrese körü körüne yönlendirmesi.
- **Pure function:** aynı girdi → aynı çıktı, yan etkisi yok; test etmesi kolay.

## Bağlantılı dosyalar
- `src/proxy.ts` (kullanan), `session.ts` (çerez adı), `adminGate.test.ts`
- Giriş sayfası `safeNextPath`'i kullanır (Görev 4)

## Dikkat / sık yapılan hatalar
- Kapı çerezin **geçerliliğine** bakmaz; bunu her zaman API (`/auth/me`) söyler.
