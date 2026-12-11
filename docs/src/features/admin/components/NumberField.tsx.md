# `src/features/admin/components/NumberField.tsx`

> **Özet:** Sayı kutusu (yıl, metrik değeri). Yazılanı olduğu gibi gösterir ("42," yazılırken), metin bir sayı olunca dışarıya sayı bildirir; boşsa `null`. Türkçe ondalık virgülünü kabul eder ("42,5" → 42.5).

## Ne işe yarar?
`<input type="number">` tarayıcıya göre farklı davranır: yarım bir değer ("42,") çoğu tarayıcıda boş okunur, kontrollü bir kutuda yazılan kaybolur; Türkçe virgülü kabul etmeyen tarayıcılar da vardır. Bu yüzden kutu metindir (`inputMode="decimal"` mobilde rakam klavyesi açar) ve çeviri burada yapılır.

## Nasıl çalışır?
1. `text` durumu ekranda görünen metindir.
2. Her değişiklikte `parse`: `""` → `null`; `42`, `42,5`, `-3` → sayı; diğer → `undefined` ("henüz sayı değil").
3. Sayı ya da `null` ise `onChange(değer)`; değilse dışarı bir şey bildirilmez, kutunun altında "Bir sayı yazın." görünür.
4. `allowDecimals` yoksa (yıl) yalnızca tam sayı kabul edilir.

## Kod üzerinden açıklama
```tsx
if (value !== shownValue) {
  setShownValue(value);
  setText(toText(value));
}
```
Değer dışarıdan değişirse (ör. "Değişiklikleri at") kutu onu gösterir. React'in önerdiği **"prop değişince durumu ayarla"** kalıbıdır: `useEffect` yerine çizim sırasında karşılaştırma yapılır, ekstra bir çizim turu olmaz.

## Kullanılan kavramlar
- **Controlled component**, **derived state** / prop'a göre durum ayarlama.

## Bağlantılı dosyalar
- `src/components/ui/TextField.tsx`, `ProjectGeneralFields.tsx`, `MetricsEditor.tsx`
