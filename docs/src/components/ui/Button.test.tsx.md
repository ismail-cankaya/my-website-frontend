# `src/components/ui/Button.test.tsx`

> **Özet:** `Button` ve `ButtonLink` bileşenlerinin testleri: varsayılan tipin `button` olması, varyant sınıfları, devre dışı durumu ve bağlantının doğru adrese gitmesi.

## Nasıl çalışır?
Testing Library bileşeni sanal bir DOM'a render eder. `screen.getByRole("button", { name: "Gönder" })` sayfada "Gönder" adlı butonu bulur. Bu, öğeyi kullanıcının ve ekran okuyucunun gördüğü şekilde aramaktır (CSS sınıfı veya id ile değil). Bu yaklaşımın adı **"test the way users use it"**.

## Kod üzerinden açıklama
```ts
vi.mock("@/lib/i18n/navigation", () => ({
  Link: ({ href, ...rest }: ComponentProps<"a">) => <a href={String(href)} {...rest} />,
}));
```
Gerçek `Link` Next.js yönlendiricisine ihtiyaç duyar; test ortamında yönlendirici yoktur. `vi.mock` modülü sahte bir sürümle değiştirir. Biz yalnızca **bizim** kodumuzu (sınıf seçimi) test etmek istiyoruz, Next.js'i değil. Buna **mocking** (taklit) denir.

```ts
it("is a plain button by default, so it never submits a form by accident", ...)
```
Test adı **neyi** değil **neden** kontrol ettiğini de söyler. Test bir gün kırılırsa okuyan kişi kuralın sebebini hemen anlar.

## Kullanılan kavramlar
- **Unit test**, **Mocking**, **Role-based queries**, **Arrange–Act–Assert**

## Bağlantılı dosyalar
- `Button.tsx`, `vitest.config.mts`, `vitest.setup.ts`
