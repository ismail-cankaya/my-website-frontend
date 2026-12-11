# `src/features/admin/components/ProjectEditor.tsx`

> **Özet:** Proje formu (Karar 4, A): üstte başlık ve "Genel" paneli, altında Türkçe / English sekmeleri ve seçili dilin metinleri. Formun bütün içeriği tek bir durumdur (`content`).

## Nasıl çalışır?
1. `content` sunucudan gelen taslakla başlar (`project.content`).
2. "Genel" alanları `changeGeneral({ ... })`, metinler `changeText(alan, değer)` ile değişir; ikisi de `setContent(önceki => yeni)` kullanır (`projectForm.ts`'teki saf fonksiyonlar).
3. Sekme değişince yalnızca gösterilen dil değişir; öteki dilde yazılanlar `content`'te durur.
4. Sayfa başlığı (`h1`) yazıldıkça güncellenir: Türkçe başlık, yoksa İngilizce, yoksa "Adsız proje".

## Kod üzerinden açıklama
```tsx
<ProjectTranslationFields key={locale} … />
```
`key` dil değişince alanları yeniden kurar; tarayıcının bir dile ait geri al (Ctrl+Z) geçmişi öteki dile taşınmaz.

Sayfa (`[id]/page.tsx`) bileşeni `key={project.version}` ile çizer: sunucudan yeni bir sürüm gelince form o sürümle baştan kurulur.

Kaydet / Yayınla ve hata gösterimi Görev 8'de bu bileşene eklenir.

## Kullanılan kavramlar
- **Single source of state**, **functional state update** (`setContent(current => …)`), **`key` ile yeniden kurma**.

## Bağlantılı dosyalar
- `ProjectGeneralFields.tsx`, `ProjectTranslationFields.tsx`, `LanguageTabs.tsx`, `../projectForm.ts`, `ProjectEditor.test.tsx`
