# `src/features/admin/postBody.test.ts`

> **Özet:** Normalleştirmenin testleri: Tiptap'in fazladan alanları atılır, seçili kod dili kalır, eksik içerik API'nin yaptığı gibi doldurulur, tanınmayan düğüm atılır, boş editör `emptyPostBody` ile aynıdır.

| Test | Beklenen |
|---|---|
| `language: null`, `start: 3`, bağlantıda `target` | hepsi atılır, `href` kalır |
| `language: "ts"` | `attrs: { language: "ts" }` kalır |
| içeriksiz paragraf / başlık / not kutusu | paragrafta anahtar yok; ötekilerde `content: []` |
| `horizontalRule`, bilinmeyen çizim (`photo`) | düğüm atılır; çizim `dashboard` olur |
| tek boş paragraf | `emptyPostBody()` ile "aynı içerik" |

## Bağlantılı dosyalar
- `postBody.ts`, `draftForm.ts` (`isSameContent`)
