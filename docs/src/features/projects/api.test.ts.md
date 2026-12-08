# `src/features/projects/api.test.ts`

> **Özet:** Proje veri kapısının (`api.ts`) davranışını kontrol eden birim testleri.

## Ne test ediliyor?
- Projeler `order` sırasıyla gelir.
- Öne çıkanlar en fazla 3 tanedir ve hepsi `isFeatured`'dır.
- `getProject` istenen dilde döner ve iki dilin slug'ını taşır.
- Bilinmeyen slug → `null`.
- Başka dilin slug'ı o dilde **kabul edilmez** (`/en/...` için `gorev-takibi` → `null`); bunun yerine `findLocalizedSlug` çevirir.
- Son projeden sonra ilk proje gelir.
- Bir dilin bütün slug'ları sırasıyla listelenir.

## Neden önemli?
Bu fonksiyonlar Phase 7'de içleri değiştirilince de aynı testlerden geçmelidir. Testler, Facade'ın sözünü (davranışını) kayıt altına alır. Buna **contract test** yaklaşımı da denir.

## Kullanılan kavramlar
- **Unit test, Vitest `describe` / `it` / `expect`**
- **Async test:** `await` ile beklenen fonksiyonları test etmek.

## Bağlantılı dosyalar
- `api.ts`, `mock-data.ts`

## Dikkat
- Testler sahte verideki gerçek değerlere bağlıdır (`task-tracker`). Sahte veri değişirse testler de güncellenir; Phase 7'de testler kendi küçük verisini kullanacak şekilde ayrılabilir.
