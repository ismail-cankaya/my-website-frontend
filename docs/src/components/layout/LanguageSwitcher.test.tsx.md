# `src/components/layout/LanguageSwitcher.test.tsx`

> **Özet:** Dil seçicinin testleri: her dil için aynı sayfanın bağlantısı oluşuyor mu, yalnızca geçerli dil işaretli mi, bileşen ekran okuyucu için adlandırılmış mı?

## Nasıl çalışır?
Ziyaretçinin `/tr/projeler/gorev-takibi` sayfasında olduğu senaryo kurulur. next-intl, `next/navigation` ve navigasyon modülleri sahte sürümlerle değiştirilir; test Next.js sunucusu olmadan çalışır.

## Kod üzerinden açıklama
```ts
vi.mock("next/navigation", () => ({
  useParams: () => ({ locale: "tr", slug: "gorev-takibi" }),
}));

vi.mock("@/lib/i18n/navigation", () => ({
  usePathname: () => "/projects/[slug]",
  Link: ({ href, locale, ...rest }) =>
    <a href={`/${locale}${href.pathname.replace("[slug]", href.params.slug)}`} {...rest} />,
}));
```
Sahte `Link` gerçeğinin yaptığının basit bir kopyasıdır: `[slug]` yerine parametreyi koyar ve dil ön ekini ekler. Test böylece dil seçicinin `Link`'e **iç adı ve parametreleri birlikte** verdiğini doğrular. Adresin Türkçe/İngilizce kelimeye çevrilmesi next-intl'in işidir; o kısım `e2e/projects.spec.ts`'te gerçek tarayıcıda test edilir.

```ts
expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/projects/gorev-takibi");
```
Bağlantı erişilebilir adıyla bulunur (`aria-label="English"`). `aria-label` kaybolursa test kırılır.

## Phase 8: SEO ve erişilebilirlik
Yeni adlar beklenir.

## Kullanılan kavramlar
- **Mocking**, **Test fixture**, **Accessible name queries**
- **Test piramidi:** Birim test bileşenin kendi sorumluluğunu, uçtan uca test bütün zinciri doğrular.

## Bağlantılı dosyalar
- `LanguageSwitcher.tsx`, `e2e/i18n.spec.ts`, `e2e/projects.spec.ts`
