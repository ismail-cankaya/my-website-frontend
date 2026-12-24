# `src/features/projects/components/ProjectStory.tsx`

> **Özet:** Projenin hikâyesi: Sorun → Çözüm → Sonuç, kum renkli bir panelde, sabit görsel ve akan metinle.

## Nasıl çalışır?
Üç adım `StickyStory`'ye verilir. Adımların başlığı yoktur; metnin kendisi büyük (`lead`) yazılır. Görseller hikâyeyi destekler:

| Adım | Görsel |
|---|---|
| Sorun | `list`: dağınık iş listesi |
| Çözüm | projenin kendi çizimi |
| Sonuç | `chart`: ölçülen sonuç |

## Kod üzerinden açıklama
```ts
const steps: StoryStep[] = [
  { id: "problem", eyebrow: t("problem"), body: project.problem, visual: <ProductMock variant="list" size="fill" /> },
```
Adım tipi (`StoryStep`) hareket bileşeninden dışa verilir; adım listesi bu sözleşmeye uyar. Etiketler ("01 · Sorun") çeviriden, metinler projeden gelir.

## Phase 7b: yüklenen görseller
Gerçek görsel varsa üç adımda da aynı görsel durur, metin kayar. Çizimler ise adıma göre değişir.

## Kullanılan kavramlar
- **Problem → Solution → Result:** Vaka çalışması (case study) anlatım kalıbı.
- **Typed props contract**

## Bağlantılı dosyalar
- `ProjectStory.module.css`, `src/components/motion/StickyStory.tsx`, `src/components/ui/Panel.tsx`
