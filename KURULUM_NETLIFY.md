# Kamu İlan Radarı — Netlify Kurulum ve Otomatik Güncelleme Rehberi

## Seçenek 1: En Kolay Yol (GitHub + Netlify Bağlantısı — Tam Otomatik)
1. GitHub'da **Private (Gizli)** bir repo oluşturun ve bu klasörün içindeki tüm dosyaları yükleyin.
2. Netlify'da **Add new site > Import an existing project > GitHub** seçip bu gizli repoyu bağlayın.
   - Build command: *(boş bırakın)*
   - Publish directory: `.`
   - Functions directory: `netlify/functions`
3. Bağladığınız anda:
   - Site açıldığında ve **Canlı Güncelle** butonuna bastığınızda `/.netlify/functions/live-radar` sunucu tarafında çalışıp **SBB Kamu İlan**'dan canlı ilanları çeker.
   - GitHub Actions (`.github/workflows/update-radar.yml`) ve Netlify Scheduled Function (`netlify/functions/scheduled-radar.mjs`) günde **3 kez (09:00, 14:00, 20:00)** otomatik günceller.
   - Sadece size özel erişim için **Profil & Ayarlar** sekmesinden 4 haneli PIN kilidi açabilirsiniz.

## Seçenek 2: Hızlı Sürükle-Bırak (Netlify Drop)
1. [app.netlify.com/drop](https://app.netlify.com/drop) sayfasını açın.
2. Bu klasörü sürükleyip bırakın.
3. Telefon ve bilgisayardan aynı Netlify adresinden erişin; üstteki **Canlı Güncelle** butonuyla verileri anlık tazeleyin.
