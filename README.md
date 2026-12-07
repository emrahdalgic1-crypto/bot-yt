# 0x0studioss YouTube Paneli

Bu proje, `@0x0studioss` kanalının herkese açık istatistiklerini YouTube Data API ile okur ve basit bir web panelinde gösterir.

## Kurulum

1. Google Cloud Console'da YouTube Data API v3 etkinleştirilmiş bir API anahtarı oluştur.
2. GitHub deposunda **Settings → Secrets and variables → Actions → New repository secret** yolunu aç.
3. Secret adını `YOUTUBE_API_KEY`, değerini yeni API anahtarın olarak kaydet.
4. **Actions** sekmesinden **Update YouTube statistics → Run workflow** seçerek ilk çalıştırmayı başlat.
5. GitHub Pages'i etkinleştirmek için **Settings → Pages → Deploy from a branch** seç, branch olarak `main`, klasör olarak `/ (root)` belirle. Kaydet.

Panel: GitHub Pages etkinleştirildikten sonra depo adresinin Pages bağlantısında açılır.

## Önemli

- Zamanlama her 5 dakikada bir istenir; GitHub Actions işleri geciktirebilir. Tam 5 dakikada bir çalışma garantisi yoktur.
- Abone sayısı kanal tarafından gizlenmişse panelde "Gizli" görünür.
- Bu proje sahte abone üretmez, otomatik abone olmaz ve izlenme manipülasyonu yapmaz.
- YouTube Data API kota sınırlarına tabidir.
- Özel YouTube Analytics verileri için ayrıca OAuth yetkilendirmesi gerekir.
- API anahtarını asla kaynak koda, README'ye veya herkese açık dosyalara koyma. Daha önce sohbette paylaşılan anahtarı iptal edip yenisini oluştur.
