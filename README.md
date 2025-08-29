# Adana Ocakbaşı Restaurant - Modern Web Sitesi Projesi

Bu repo, Mannheim'da bulunan Adana Ocakbaşı Restaurant için sıfırdan tasarlanan modern, profesyonel ve çok dilli web sitesinin kaynak kodlarını içermektedir.

## 🎆 Projenin Özellikleri

- ✨ **Ultra Modern Tasarım:** Gradient efektleri, glow animasyonları ve profesyonel tipografi
- 🌍 **Çok Dilli Destek:** Almanca (varsayılan), Türkçe ve İngilizce
- 📱 **Tam Responsive:** Tüm cihazlarda mükemmel görünüm (mobil-first yaklaşım)
- 🚀 **Yüksek Performans:** WebP formatı, lazy loading ve optimize edilmiş görseller
- 🎥 **Sinematik Video:** Ana sayfada otomatik oynatılan 4K arka plan videosu
- 🍴 **Interaktif Menü:** Kategorilere göre filtrelenebilir dinamik menü + PDF indirme
- 🖼️ **Modern Galeri:** Hover efektleri ve responsive grid sistem
- 🎨 **Premium Efektler:** Glow, pulse, float animasyonları
- 📊 **SEO Optimize:** Semantik HTML5, meta tags ve açık graf

## 📂 Proje Yapısı

```
/
├── assets/
│   ├── css/
│   │   └── style.css           # Ana stil dosyası
│   ├── js/
│   │   └── main.js             # JavaScript fonksiyonları
│   ├── images/
│   │   ├── originals/          # Orijinal görseller
│   │   └── optimized/          # Optimize edilmiş görseller
│   └── videos/
│       └── optimized/          # Optimize edilmiş videolar
├── data/
│   ├── de.json                 # Almanca dil dosyası
│   ├── en.json                 # İngilizce dil dosyası
│   ├── tr.json                 # Türkçe dil dosyası
│   ├── menu.json               # Menü verileri
│   └── menu_image_mapping.json # Menü görsel eşleştirmeleri
│
├── index.html                  # Ana Sayfa
├── about.html                  # Hakkımızda
├── menu.html                   # Menü
├── gallery.html                # Galeri
├── contact.html                # İletişim
│
├── optimize_images.ps1         # Görsel optimizasyon scripti (PowerShell)
└── README.md                   # Bu dosya
```

## 🚀 Kurulum ve Başlatma

### Gereksinimler

- Modern bir web tarayıcı (Chrome, Firefox, Safari, Edge)
- Python 3.x (test sunucusu için) veya herhangi bir HTTP sunucu
- FFmpeg (görsel optimizasyonu için - opsiyonel)

### Yerel Test

1. Projeyi klonlayın:
```bash
git clone https://github.com/yourusername/adana-restaurant.git
cd adana-restaurant
```

2. Basit bir HTTP sunucu başlatın:
```bash
# Python ile:
python -m http.server 8000

# Veya Node.js ile (http-server paketi gerekli):
npx http-server -p 8000

# Veya VS Code Live Server eklentisi ile
```

3. Tarayıcınızda açın:
```
http://localhost:8000
```

## 🎨 Tasarım Özellikleri

- **Renk Paleti:**
  - Ana Renk: `#FF6B35` (Sıcak Turuncu)
  - Arka Plan: `#0A0A0A` (Koyu Siyah)
  - Metin: `#FFFFFF` (Beyaz)
  - İkincil: `#B0B0B0` (Gri)

- **Tipografi:**
  - Başlıklar: Playfair Display
  - Gövde Metni: Inter

- **Responsive Breakpoints:**
  - Mobil: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## 🔄 İçerik Güncelleme

### Dil Dosyalarını Güncelleme

`data/` klasöründeki JSON dosyalarını düzenleyerek site içeriğini güncelleyebilirsiniz:

- `de.json` - Almanca içerik
- `tr.json` - Türkçe içerik
- `en.json` - İngilizce içerik

### Menü Güncelleme

`data/menu.json` dosyasını düzenleyerek menü öğelerini ekleyebilir veya güncelleyebilirsiniz.

### Görsel Ekleme

1. Yeni görselleri `assets/images/originals/` klasörüne ekleyin
2. PowerShell scriptini çalıştırın (FFmpeg gerekli):
```powershell
.\optimize_images.ps1
```

## 📱 Mobil Uyumluluk

Site, tüm modern cihazlarda mükemmel görünmesi için optimize edilmiştir:

- ✅ iOS Safari
- ✅ Android Chrome
- ✅ Tablet görünümü
- ✅ Desktop tarayıcılar

## 🌐 Canlı Yayınlama

### Vercel ile Yayınlama

1. [Vercel.com](https://vercel.com)'a gidin
2. GitHub hesabınızla giriş yapın
3. "New Project" seçin
4. Bu repoyu import edin
5. Deploy butonuna tıklayın

### Netlify ile Yayınlama

1. [Netlify.com](https://netlify.com)'a gidin
2. Projeyi sürükle-bırak ile yükleyin
3. Veya GitHub entegrasyonu ile otomatik deploy ayarlayın

## 📞 İletişim

**Adana Ocakbaşı Restaurant**
- Adres: G2 3-4, 68159 Mannheim, Germany
- Telefon: +49 (621) - 401 646 46
- E-Mail: info@adana-restaurant.de

## 🛠️ Teknik Detaylar

- **HTML5** - Semantik markup
- **CSS3** - Modern stil ve animasyonlar
- **Vanilla JavaScript** - Framework bağımlılığı yok
- **JSON** - Veri yönetimi
- **WebP** - Optimize edilmiş görsel formatı

## 📄 Lisans

Bu proje Adana Ocakbaşı Restaurant için özel olarak geliştirilmiştir. Tüm hakları saklıdır.

---

**Geliştirici Notları:**

- Site performansı için görseller WebP formatında optimize edilmiştir
- Lazy loading ile sayfa yükleme hızı artırılmıştır
- SEO optimizasyonu için semantik HTML kullanılmıştır
- Accessibility (Erişilebilirlik) standartlarına uygun geliştirilmiştir
