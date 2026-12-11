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

## İşlemler ve hatalar
- Durum ve istekler `useProjectActions`'ta; bu bileşen onları yerleştirir: üstte `ActionBar`, gerekirse oturum uyarısı (`SessionExpiredNotice`) ve hata mesajı (`role="alert"`).
- `errorFor(yol)`: API'nin o alan için döndürdüğü hata anahtarını (`required`, `slugFormat`…) çevirip alanın altına yazar. Eksik alanı olan dil sekmesi kırmızı noktalıdır (`errors.invalidLocales`).
- Sil, Yayından kaldır ve Değişiklikleri at önce `ConfirmDialog` açar (`confirming` durumu); onaylanınca işlem çalışır.
- `useUnsavedChanges(isDirty)`: kaydedilmemiş değişiklik varken sekme kapatılırsa tarayıcı uyarır, menü bağlantıları sorar.

## Kullanılan kavramlar
- **Single source of state**, **functional state update** (`setContent(current => …)`), **`key` ile yeniden kurma**.

## Bağlantılı dosyalar
- `ProjectGeneralFields.tsx`, `ProjectTranslationFields.tsx`, `LanguageTabs.tsx`, `../projectForm.ts`, `ProjectEditor.test.tsx`

## Next.js sayfaları saklar (React Activity)
`cacheComponents` açıkken Next.js ziyaret edilen sayfaları kapatmaz, gizler (React **`<Activity>`**); geri dönünce bileşenlerin durumu (`useState`) olduğu gibi gelir. Dıştaki `ProjectEditor`, formu `key={useRouter().bfcacheId}` ile çizer. **`bfcacheId`**: Next.js'in her yeni gezintide (bağlantı, `router.push`) değiştirdiği, geri/ileri tuşunda aynı bıraktığı kimlik. Sonuç:
- projeye yeniden girilince form kaydedilmiş taslakla baştan başlar ("Kaydetmeden çık" denmiş değişiklikler geri gelmez),
- tarayıcının geri/ileri tuşunda yazılanlar korunur.
