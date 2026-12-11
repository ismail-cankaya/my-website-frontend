# `src/features/admin/slugify.test.ts`

> **Özet:** Slug üretiminin testleri: Türkçe harfler, büyük harfler, işaretler, boş sonuç, 200 karakter sınırı ve API deseni.

| Girdi | Beklenen |
|---|---|
| `Görev Takibi` | `gorev-takibi` |
| `İstanbul Şubesi` | `istanbul-subesi` |
| `IŞIK ÇAĞI` | `isik-cagi` |
| `  C# ve .NET -- 2025!  ` | `c-ve-net-2025` |
| `!!!` | `""` |
| 250 karakterlik başlık | en çok 200 karakter, tireyle bitmez |

Son test birkaç zor başlığın sonucunun API desenine uyduğunu (ya da boş olduğunu) denetler. `it.each`: aynı testi bir tablo satırları için ayrı ayrı çalıştırır.

## Bağlantılı dosyalar
- `slugify.ts`
