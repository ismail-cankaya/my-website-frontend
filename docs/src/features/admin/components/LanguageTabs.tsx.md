# `src/features/admin/components/LanguageTabs.tsx`

> **Özet:** Metinlerin üstündeki "Türkçe / English" sekmeleri (Karar 4, A). Klavyeyle sol/sağ okla geçilir; eksik alanı olan dilin sekmesinde kırmızı nokta ve ekran okuyucu için "eksik alan var".

## Nasıl çalışır?
**WAI-ARIA tabs pattern** (erişilebilir sekme deseni):
- Kapsayıcı `role="tablist"`, her düğme `role="tab"`, seçili olan `aria-selected="true"`.
- Her sekme, içerik panelini `aria-controls` ile gösterir; panel (`ProjectEditor`'da `role="tabpanel"`) sekmeye `aria-labelledby` ile bağlanır. `getTabId` ve `getPanelId` iki tarafın aynı kimlikleri kullanmasını sağlar.
- Yalnızca seçili sekme Tab sırasındadır (`tabIndex={0}`, ötekiler `-1`). Sekmeler arasında **ok tuşlarıyla** gezilir (sona gelince başa döner); Tab bir sonraki alana, yani panele geçer.

```tsx
aria-label={invalid[locale] ? `${t(locale)}, ${t("missingFields")}` : undefined}
```
Kırmızı nokta yalnızca görseldir (`aria-hidden`); ekran okuyucu sekmeyi "English, eksik alan var" diye okur. Ad tek bir `aria-label` olarak verilir: sekme bir flex kutusu olduğundan tarayıcılar iç parçalardan ad kurarken araya farklı boşluklar koyuyordu ("English , eksik…").

## Kullanılan kavramlar
- **WAI-ARIA tabs**, **roving tabindex**, **`aria-label`**.

## Bağlantılı dosyalar
- `LanguageTabs.module.css`, `ProjectEditor.tsx`, `LanguageTabs.test.tsx`
