# `src/features/admin/components/PostsOverview.test.tsx`

> **Özet:** Liste sayfasının testleri: türün başlığı; satırda başlık (İngilizceye düşer) ve durum; tek sayfada sayfa bağlantısı yok; seçili durum süzgeci işaretli, "Hepsi" sade liste adresine gider, sayfa bağlantıları süzgeci korur (`/admin/news?status=published&page=3`); boş listede türe özel not, boş süzgeçte "Bu durumda yazı yok." notu.

`NewPostButton` taklit edilir (`vi.mock`): yönlendirici ve API gerektirir, bu testin konusu değildir.

## Bağlantılı dosyalar
- `PostsOverview.tsx`
