# `src/components/layout/LanguageSwitcher.test.tsx`

> **Özet:** Dil seçicinin testleri: her dil için aynı sayfanın bağlantısı oluşuyor mu, yalnızca geçerli dil işaretli mi, bileşen ekran okuyucu için adlandırılmış mı?

## Nasıl çalışır?
Ziyaretçinin `/tr/projects` sayfasında olduğu senaryo kurulur. next-intl ve navigasyon modülleri sahte sürümlerle değiştirilir; böylece test Next.js sunucusu olmadan çalışır.

## Kod üzerinden açıklama
```ts
vi.mock("next-intl", () => ({
  useLocale: () => "tr",
  useTranslations: () => (key: string) => ({ label: "Dil seçimi", tr: "Türkçe", en: "English" })[key],
}));
```
`useTranslations` bir çeviri fonksiyonu döndürür. Sahte sürüm basit bir sözlükten okur. Testin girdileri (dil = tr, sayfa = /projects) tamamen bizim kontrolümüzdedir; buna **test fixture** denir.

```ts
expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/projects");
```
Bağlantı adıyla bulunur. `aria-label="English"` olduğu için erişilebilir ad "English"tir. Test aynı zamanda erişilebilirliği de doğrular: `aria-label` kaybolursa test kırılır.

## Kullanılan kavramlar
- **Mocking**, **Test fixture**, **Accessible name queries**

## Bağlantılı dosyalar
- `LanguageSwitcher.tsx`, `e2e/i18n.spec.ts` (aynı davranışın gerçek tarayıcı testi)
