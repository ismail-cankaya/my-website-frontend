# `src/lib/i18n/routing.test.ts`

> **Özet:** Dil listesinin doğru olduğunu ve `isAppLocale` fonksiyonunun yalnızca desteklenen dilleri kabul ettiğini kontrol eden birim testi.

## Nasıl çalışır?
`describe` testleri gruplar, `it` tek bir beklentiyi anlatır, `expect` ise sonucu kontrol eder.

## Kod üzerinden açıklama
```ts
it.each(["de", "TR", "", undefined])("rejects %s", (value) => {
  expect(isAppLocale(value)).toBe(false);
});
```
`it.each` aynı testi farklı girdilerle tekrar çalıştırır; `%s` test adına girdinin yazılmasını sağlar. Böylece dört ayrı testi tek blokta yazarız. Bu yönteme **parameterized test** (parametreli test) denir.

Neden `"TR"` reddedilmeli? Adresler küçük harf kullanır. Büyük harfi kabul etseydik `/TR` ve `/tr` iki ayrı sayfa gibi görünürdü.

Neden `undefined`? Kök layout dili okuyamazsa `undefined` gelebilir. Fonksiyon bu durumda çökmemeli, `false` dönmelidir. Bu bir **sınır durumu (edge case)** testidir.

## Kullanılan kavramlar
- **Parameterized test**, **Edge case**

## Bağlantılı dosyalar
- `src/lib/i18n/routing.ts`: test edilen dosya
