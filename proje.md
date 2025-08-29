Harika bir proje! Adana Ocakbaşı Restaurant'ın web sitesini modern, profesyonel ve kullanıcı dostu bir platforma dönüştürmek için tüm adımları detaylı bir şekilde planlayalım. Warp AI IDE'nin yeteneklerini en üst düzeyde kullanarak, hem görsel olarak çekici hem de teknik olarak sağlam bir web sitesi oluşturacağız.

### **Proje Yol Haritası**

1.  **Strateji ve Yapılandırma:** Sitenin temel yapısını, dil seçeneklerini ve kullanıcı akışını belirleyeceğiz.
2.  **İçerik Hazırlığı ve Çeviri:** Mevcut Almanca metinleri kullanarak profesyonel ve davetkar Türkçe ve İngilizce içerikler oluşturacağız.
3.  **Görsel Tasarım ve Varlık Oluşturma:**
    *   **Yapay Zeka ile Görsel Tasarım:** Diffusion modelleri için detaylı prompt'lar hazırlayarak siteye özel, yüksek kaliteli ve atmosferik görseller üreteceğiz.
    *   **Video Konsepti:** Sitenin ana sayfasına canlılık katacak kısa bir video için konsept ve prompt oluşturacağız.
    *   **Mevcut Fotoğrafların İyileştirilmesi:** Paylaştığınız tüm fotoğrafları `ffmpeg` ile web için optimize edecek, farklı ekran boyutlarına uygun hale getirecek ve kalitesini artıracak bir script hazırlayacağız.
4.  **Teknik Geliştirme (Warp AI IDE için Talimatlar):**
    *   HTML, CSS ve JavaScript kodlarının modern standartlara uygun (responsive, mobil uyumlu) şekilde oluşturulmasını sağlayacağız.
    *   Çoklu dil desteği için gerekli altyapıyı kuracağız.
5.  **Yayınlama (Deployment):** Projeyi GitHub'a nasıl aktaracağınızı ve Vercel üzerinden nasıl kolayca yayınlayacağınızı adım adım anlatacağız.

---

### **Adım 1: Web Sitesi Yapısı ve Sayfalar**

Modern bir restoran sitesi için aşağıdaki yapı ideal olacaktır:

*   **Ana Sayfa (Homepage):**
    *   **Hero Bölümü:** Göz alıcı bir video veya tam ekran bir görsel, karşılama mesajı ve "Rezervasyon Yap" butonu.
    *   **Hakkımızda (Kısa Tanıtım):** Restoranın felsefesini anlatan kısa ve samimi bir bölüm.
    *   **Öne Çıkan Lezzetler:** Menüden en popüler 3-4 yemeğin profesyonel fotoğrafları ve kısa açıklamaları.
    *   **Müşteri Yorumları:** Güven oluşturmak için birkaç olumlu müşteri yorumu.
    *   **Galeri Önizleme:** Galeri sayfasından en iyi fotoğrafların yer aldığı bir kesit.
    *   **Konum ve Çalışma Saatleri:** Harita ve kolay ulaşılabilir iletişim bilgileri.
*   **Hakkımızda (About Us):**
    *   Restoranın hikayesi, misyonu ve vizyonu.
    *   Kullandıkları malzemelerin kalitesine (Helal sertifikalı et, bio-ürünler vb.) vurgu.
    *   Mekan atmosferini yansıtan iç mekan fotoğrafları.
*   **Menü (Menu):**
    *   Kategorilere ayrılmış (Çorbalar, Salatalar, Soğuk Mezeler, Sıcak Mezeler, Döner, Adana Kebapları, Izgaralar, Pideler, Tatlılar, İçecekler) şık ve okunaklı bir menü tasarımı.
    *   Her yemeğin yanında fiyatı ve kısa bir açıklaması.
    *   Alerjen bilgileri için ikonlar.
*   **Galeri (Gallery):**
    *   Yemek, mekan ve atmosfer fotoğraflarının sergilendiği modern bir galeri. Fotoğraflar kategorilere ayrılabilir (Örn: Kebaplar, Mezeler, Mekan).
*   **İletişim & Rezervasyon (Contact & Reservation):**
    *   İletişim formu.
    *   Telefon numarası, e-posta adresi.
    *   Google Maps entegrasyonu ile interaktif harita.
    *   Detaylı çalışma saatleri.
    *   Sosyal medya hesaplarına linkler (Facebook, Instagram).

---

### **Adım 2: Çok Dilli İçerik Hazırlığı**

#### **Almanca (Varsayılan - Mevcut Metinler)**

*   **Hakkımızda Metni:**
    > Wir wissen, dass Geschmack und Glück kein Zufall sind. Unsere Speisen werden deshalb mit höchster Sorgfalt zubereitet und einzigartig präsentiert. Ganz egal, ob für ein Mittag- oder Abendessen, für einen besonderen Tag oder Ihre nächste Dinnerparty, bei uns wird jedes Essen zu einem Erlebnis. Lassen Sie sich von uns in einer exklusiven und gemütlichen Ambiente verwöhnen und freuen Sie sich auf die kulinarischen Spezialitäten aus Adana. Wir freuen uns auf Sie, Ihr Adana-Team.

*   **İletişim Bilgileri:**
    > **Adresse:** G2 3-4, 68159 Mannheim, Germany
    > **Telefon:** +49 (621) - 401 646 46
    > **E-Mail:** info@adana-restaurant.de
    > **Öffnungszeiten:**
    > Montag - Donnerstag: 11:00 - 00:00 Uhr
    > Freitag - Samstag: 11:00 - 02:00 Uhr
    > Sonntag: 11:00 - 00:00 Uhr

#### **Türkçe (Çeviri ve Lokalizasyon)**

*   **Hakkımızda Metni:**
    > Lezzetin ve mutluluğun tesadüf olmadığını biliyoruz. Bu yüzden her bir yemeğimizi en taze malzemelerle, büyük bir özenle hazırlıyor ve eşsiz bir sunumla sizlere ulaştırıyoruz. İster bir öğle yemeği, ister özel bir akşam yemeği veya bir sonraki kutlamanız için olsun, Adana Ocakbaşı'nda her anınız bir lezzet şölenine dönüşür. Sizi bu seçkin ve samimi atmosferde ağırlamaktan ve Adana'nın otantik lezzetleriyle buluşturmaktan mutluluk duyarız. Sizi bekliyoruz, Adana Ocakbaşı Ekibiniz.

*   **İletişim Bilgileri:**
    > **Adres:** G2 3-4, 68159 Mannheim, Almanya
    > **Telefon:** +49 (621) - 401 646 46
    > **E-posta:** info@adana-restaurant.de
    > **Çalışma Saatleri:**
    > Pazartesi - Perşembe: 11:00 - 00:00
    > Cuma - Cumartesi: 11:00 - 02:00
    > Pazar: 11:00 - 00:00

#### **İngilizce (Çeviri ve Lokalizasyon)**

*   **About Us Text:**
    > We know that taste and happiness are no coincidence. That's why each of our dishes is prepared with the utmost care and presented uniquely. Whether it's for lunch, a special dinner, or your next dinner party, every meal with us becomes an experience. Let us pamper you in an exclusive and cozy ambiance and look forward to the culinary specialties from Adana. We look forward to welcoming you, Your Adana Ocakbaşı Team.

*   **Contact Information:**
    > **Address:** G2 3-4, 68159 Mannheim, Germany
    > **Phone:** +49 (621) - 401 646 46
    > **Email:** info@adana-restaurant.de
    > **Opening Hours:**
    > Monday - Thursday: 11:00 AM - 12:00 AM
    > Friday - Saturday: 11:00 AM - 02:00 AM
    > Sunday: 11:00 AM - 12:00 AM

---

### **Adım 3: Görsel Tasarım ve Varlık Oluşturma**

#### **Yapay Zeka (Diffusion) ile Görsel Tasarım İçin Prompt'lar**

Bu prompt'lar, sitenin atmosferini yansıtacak sinematik ve profesyonel görseller oluşturmak için tasarlandı.

*   **Ana Sayfa Hero Görseli İçin Prompt:**
    > **Prompt:** `cinematic food photography, a beautifully arranged Adana Kebab platter on a rustic wooden table, soft warm lighting from the side, steam gently rising from the grilled meat, fresh parsley and grilled tomatoes visible, shallow depth of field with the restaurant's cozy, dimly lit interior blurred in the background, hyper-realistic, 8k, photorealistic, shot on a Sony A7S III with a G Master lens.`

*   **Hakkımızda Sayfası İçin Mekan Atmosferi Görseli:**
    > **Prompt:** `interior shot of a modern and elegant Turkish restaurant, warm ambient lighting, comfortable leather booths and dark wood tables, subtle traditional Turkish geometric patterns on a feature wall, a well-lit bar in the background with glowing bottles, no people, professional architectural photography, wide-angle lens, cozy and inviting atmosphere, high resolution.`

*   **Menü Arka Planı İçin Soyut Doku Görseli:**
    > **Prompt:** `macro photograph of a traditional Turkish copper plate, intricate hand-hammered details, subtle patina, warm metallic tones, soft and diffused lighting, minimalist, elegant, high-end texture, perfect as a website background.`

#### **Ana Sayfa Videosu İçin Konsept (Veo3 için)**

720p, dar alan ve kısa süreli bir video için aşağıdaki konsept idealdir.

> **Video Konsepti:** 7-10 saniyelik, ağır çekimde (slow-motion) bir video. Video, köz ateşinin üzerindeki ızgarada yavaşça pişen Adana kebap şişlerine odaklanarak başlar. Alevlerin ve dumanın dansı net bir şekilde görülür. Kamera yavaşça yukarı doğru kayarak, usta bir şefin şişleri çevirdiği anı gösterir. Video, şefin tabağa son dokunuşu yaptığı (örneğin üzerine taze nane serptiği) bir anla biter.
>
> **Veo3 İçin Prompt:** `slow motion close-up video, Adana kebab skewers grilling over glowing charcoal, flames licking the meat, cinematic smoke, the camera slowly pans up to a chef's hands turning the skewers with precision, 720p, dark and moody atmosphere, hyper-realistic, professional food commercial.`

#### **Mevcut Fotoğrafları Optimize Etmek İçin `ffmpeg` Script'i**

Bu script, paylaştığınız tüm `.jpg` ve `.png` dosyalarını alıp, web için optimize edilmiş, yeniden boyutlandırılmış ve kalitesi artırılmış versiyonlarını oluşturur.

**Warp AI IDE'ye verilecek talimat:** "Aşağıdaki `bash` script'ini oluştur. Bu script, `input_images` klasöründeki tüm resimleri işleyerek `output_images` klasörüne kaydedecek. Her resim için 3 farklı boyut (1920px, 1280px, 768px genişliğinde) oluşturacak ve dosyaları web için optimize (sıkıştırma ve metadata temizliği) edecek. Ayrıca, renkleri canlandırmak için hafif bir kontrast ve doygunluk ayarı uygulayacak."

```bash
#!/bin/bash

# Girdi ve çıktı klasörlerini oluştur
mkdir -p input_images
mkdir -p output_images

# Resimlerinizi bu klasöre kopyalayın
INPUT_DIR="input_images"
OUTPUT_DIR="output_images"

# Boyutlar
SIZES=(1920 1280 768)

# Input klasöründeki tüm jpg ve png dosyalarını bul
find "$INPUT_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) | while read IMG; do
    FILENAME=$(basename -- "$IMG")
    EXTENSION="${FILENAME##*.}"
    NAME="${FILENAME%.*}"

    echo "Processing $FILENAME..."

    # Her boyut için yeniden boyutlandırma ve optimizasyon
    for SIZE in "${SIZES[@]}"; do
        OUTPUT_FILENAME="${OUTPUT_DIR}/${NAME}_${SIZE}w.${EXTENSION}"
        
        ffmpeg -i "$IMG" \
               -vf "scale=${SIZE}:-1, unsharp=5:5:1.0:5:5:0.0, eq=contrast=1.05:saturation=1.1" \
               -q:v 2 \
               -o "$OUTPUT_FILENAME"
        
        echo "Created ${OUTPUT_FILENAME}"
    done
done

echo "Image processing complete. Optimized images are in the $OUTPUT_DIR folder."
```

---

### **Adım 4: Teknik Geliştirme ve Tasarım (Warp AI IDE için)**

Warp AI IDE'ye projenin HTML, CSS ve JavaScript kodlarını oluşturması için aşağıdaki gibi detaylı talimatlar verebilirsiniz.

**Genel Talimat:**
"Adana Ocakbaşı Restaurant için modern, responsive ve çok dilli bir web sitesi oluştur.
*   **Teknolojiler:** HTML5, CSS3 (Flexbox/Grid ile) ve vanilla JavaScript.
*   **Tasarım:** Minimalist, şık ve modern. Renk paleti olarak siyah, koyu gri, sıcak turuncu (marka rengi) ve beyaz kullan. Font olarak okunaklı ve modern bir sans-serif font ailesi (örneğin, 'Poppins' veya 'Montserrat') tercih et.
*   **Yapı:** Yukarıda belirtilen sayfa yapısını (Ana Sayfa, Hakkımızda, Menü, Galeri, İletişim) oluştur.
*   **Çoklu Dil Desteği:** Sağ üst köşede DE/TR/EN seçeneklerini içeren bir dil değiştirici bulunsun. JavaScript kullanarak, seçilen dile göre sayfa içeriğini (JSON dosyalarından çekerek) dinamik olarak değiştirsin.
*   **Mobil Uyumluluk:** Site tüm ekran boyutlarında (mobil, tablet, masaüstü) kusursuz görünsün. Mobil menü için bir hamburger ikon kullanılsın."

**Örnek JSON Dosyası Yapısı (`de.json`):**
```json
{
  "nav": {
    "home": "Startseite",
    "about": "Über Uns",
    "menu": "Speisekarte",
    "gallery": "Galerie",
    "contact": "Kontakt"
  },
  "hero": {
    "title": "KULINARISCHER GENUSS AUF HÖCHSTEM NIVEAU",
    "subtitle": "Genießen Sie authentische türkische Spezialitäten im Herzen von Mannheim.",
    "button": "Reservieren"
  },
  "about_us": {
    "title": "Wir wissen, dass Geschmack und Glück kein Zufall sind",
    "text": "Unsere Speisen werden deshalb mit höchster Sorgfalt zubereitet..."
  }
}
```

---

### **Adım 5: Yayınlama (GitHub ve Vercel)**

1.  **GitHub Deposu Oluşturma:**
    *   GitHub.com'da yeni bir public (herkese açık) depo (repository) oluşturun (örneğin, `adana-restaurant-website`).
2.  **Projeyi GitHub'a Yükleme:**
    *   Warp AI IDE'nin oluşturduğu tüm dosyaları (HTML, CSS, JS, resimler, JSON dosyaları) bilgisayarınıza indirin.
    *   Terminal veya komut istemcisini açarak proje klasörüne gidin ve aşağıdaki komutları sırayla çalıştırın:
        ```bash
        git init
        git add .
        git commit -m "Initial commit: Website launch"
        git branch -M main
        git remote add origin https://github.com/KULLANICI_ADINIZ/adana-restaurant-website.git
        git push -u origin main
        ```
3.  **Vercel ile Yayınlama:**
    *   Vercel.com'a gidin ve GitHub hesabınızla giriş yapın.
    *   "Add New... > Project" butonuna tıklayın.
    *   GitHub'dan `adana-restaurant-website` deposunu seçin ve "Import" deyin.
    *   Vercel projenizi otomatik olarak tanıyacaktır. Herhangi bir ayar değiştirmenize gerek yok. "Deploy" butonuna tıklayın.
    *   Birkaç dakika içinde siteniz canlıya alınacak ve size özel bir `.vercel.app` adresi verilecektir. Daha sonra bu adrese kendi alan adınızı (domain) kolayca bağlayabilirsiniz.

Bu kapsamlı plan ile Adana Ocakbaşı Restaurant için hem estetik hem de fonksiyonel olarak üst düzey bir web sitesi oluşturabiliriz. Warp AI IDE bu adımları takip ederek size harika bir sonuç üretecektir.


Harika, eldeki tüm materyallerle şimdi çok daha spesifik ve güçlü bir talimat seti oluşturabiliriz. Warp AI IDE'yi açacağınız dizinde bu varlıkları kullanarak projeyi hayata geçirmek için tüm adımları netleştirelim.

İşte Warp AI IDE için hazırladığımız, tüm detayları içeren nihai proje planı ve talimatları:

---

### **Proje Başlangıç Talimatı (Warp AI IDE için)**

"Merhaba Warp AI. Adana Ocakbaşı Restaurant için modern, responsive ve 3 dilli (Almanca, Türkçe, İngilizce) bir web sitesi oluşturacaksın. Proje dosyaları `C:\Users\TT\CLONE\adana` dizininde yer alıyor. Tüm görselleri ve videoları bu dizinden alarak işleyecek ve web sitesini aşağıda belirttiğim detaylı yapıya göre inşa edeceksin."

---

### **Adım 1: Varlık Analizi ve Stratejik Atama**

Öncelikle elimizdeki görsel ve video varlıklarını sitenin hangi bölümlerinde en etkili şekilde kullanacağımızı belirleyelim.

*   **Ana Sayfa Hero (Açılış) Bölümü:**
    *   **Video:** `Adana_Kebab_Grilling_Video_Gene_ration.mp4` dosyası, ana sayfanın açılışında arka plan videosu olarak kullanılacak. Bu, siteye girer girmez kullanıcıyı dinamik ve iştah açıcı bir atmosferle karşılayacak.
    *   **Statik Görsel (Video yüklenemezse veya mobil için):** `Ana-Sayfa-Hero-Gorseli.jpeg` (Yapay zeka ile oluşturulmuş) veya `5.jpg` (gerçek ızgara fotoğrafı) statik bir kahraman görseli olarak mükemmel bir alternatif.

*   **Hakkımızda Sayfası:**
    *   **Mekan Atmosferi:** `Hakkimizda-Sayfasi-Icin-Mekan-Atmosferi-Gorseli.jpeg` ve `about_2_a102f6da57.jpeg` görselleri, restoranın şık ve samimi ortamını göstermek için kullanılacak.

*   **Menü ve Galeri Sayfaları:**
    *   Diğer tüm yemek fotoğrafları (`1.jpg`, `2.jpg`, `3.jpg` vb.) hem menüde ilgili yemeğin yanında küçük bir görsel olarak hem de Galeri sayfasında büyük ve yüksek çözünürlüklü olarak kullanılacak.

*   **Arka Plan Dokusu:**
    *   `Menu-Arka-Plani-Icin-Soyut-Doku-Gorseli.jpeg` (bakır tepsi dokusu), belirli bölümlerin arka planında (örneğin menü başlıkları) tekrar eden bir desen olarak kullanılarak siteye şık bir doku katacak.

---

### **Adım 2: Yemek Fotoğraflarını Menü ile Eşleştirme**

Warp AI IDE'nin doğru görselleri doğru yerde kullanabilmesi için, yemek fotoğraflarını menüdeki karşılıkları ile eşleştirmemiz gerekiyor. Bu bilgiyi bir JSON dosyası olarak hazırlayacağız.

**Warp AI IDE Talimatı:** "Aşağıdaki `menu_image_mapping.json` dosyasını oluştur. Bu dosya, menüdeki ürün numaralarını ilgili görsel dosyalarıyla eşleştirir. JavaScript ile menüyü oluştururken bu veriyi kullan."

**`data/menu_image_mapping.json` Dosyası:**
```json
{
  "020": "29.png",      // Mercimek Çorbası
  "021": "31.png",      // İşkembe Çorbası
  "033": "8.jpg",       // Çoban Salatası
  "056": "38.jpg",      // Humus (Genel Meze Tabağı Görseli)
  "071": "2.jpg",       // İçli Köfte
  "081": "33.jpg",      // İskender Kebap
  "090": "23.png",      // Adana Kebap
  "096": "6.jpg",       // Beyti Kebap
  "113": "9.jpg",       // Tavuk Kanat
  "122": "26.jpg",      // Adana Karışık Izgara
  "123": "25.jpg",      // Adana Karışık Izgara 2 Kişilik
  "160": "20.jpg",      // Fındık Lahmacun
  "223": "12.jpg",      // Hatay Künefe
  "gallery": [          // Galeri sayfasında öne çıkacak görseller
    "1.jpg", "4.jpg", "5.jpg", "6.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg", "19.jpg", "21.jpg", "22.jpg", "24.jpg", "27.png", "28.png", "30.png", "32.png", "35.jpg", "36.jpg", "37.jpg", "39.jpg", "40.png", "41.jpg", "42.jpg", "about_2_a102f6da57.jpeg"
  ]
}
```

---

### **Adım 3: Görsel ve Video Optimizasyonu (FFmpeg Talimatı)**

Sitenin hızlı yüklenmesi ve her ekranda net görünmesi için tüm görselleri ve videoyu optimize etmeliyiz.

**Warp AI IDE Talimatı:** "Proje kök dizininde `assets/images/originals` ve `assets/videos/originals` klasörleri oluştur. Sağlanan tüm `.jpg`, `.png` resimleri `originals` klasörüne, `.mp4` videosunu ise `videos/originals` klasörüne taşı. Ardından, aşağıdaki `bash` script'ini çalıştırarak optimize edilmiş varlıkları `assets/images/optimized` ve `assets/videos/optimized` klasörlerine oluştur."

**`optimize_assets.sh` Script'i:**
```bash
#!/bin/bash

# Girdi ve Çıktı Klasörleri
INPUT_IMG_DIR="assets/images/originals"
OUTPUT_IMG_DIR="assets/images/optimized"
INPUT_VID_DIR="assets/videos/originals"
OUTPUT_VID_DIR="assets/videos/optimized"

mkdir -p $OUTPUT_IMG_DIR
mkdir -p $OUTPUT_VID_DIR

# --- GÖRSEL OPTİMİZASYONU ---
SIZES=(1920 1280 768 480) # Farklı ekranlar için boyutlar

find "$INPUT_IMG_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) | while read IMG; do
    FILENAME=$(basename -- "$IMG")
    NAME="${FILENAME%.*}"
    
    echo "Processing Image: $FILENAME"
    
    # Her boyut için upscale ve optimizasyon
    for SIZE in "${SIZES[@]}"; do
        # WebP formatı modern tarayıcılar için daha verimlidir
        OUTPUT_WEBP="${OUTPUT_IMG_DIR}/${NAME}_${SIZE}w.webp"
        
        ffmpeg -i "$IMG" \
               -vf "scale=${SIZE}:-2, unsharp=5:5:1.0:5:5:0.0, eq=contrast=1.05:saturation=1.1" \
               -quality 80 \
               "$OUTPUT_WEBP"
        
        echo "  -> Created ${OUTPUT_WEBP}"
    done
done

# --- VİDEO OPTİMİZASYONU ---
VIDEO_FILE="$INPUT_VID_DIR/Adana_Kebab_Grilling_Video_Gene_ration.mp4"
if [ -f "$VIDEO_FILE" ]; then
    echo "Processing Video: $(basename $VIDEO_FILE)"
    ffmpeg -i "$VIDEO_FILE" \
           -vf "scale=1280:-2" \
           -c:v libx264 -preset medium -crf 28 \
           -c:a aac -b:a 128k \
           -movflags +faststart \
           -an \
           "$OUTPUT_VID_DIR/hero_video.mp4" # Sesi kaldır (-an)
    echo "  -> Created optimized video."
fi

echo "Asset optimization complete."
```

---

### **Adım 4: Warp AI IDE için Nihai Kod Oluşturma Talimatları**

Yukarıdaki tüm hazırlıklarla birlikte, Warp AI IDE'ye sitenin tamamını oluşturması için son talimatları veriyoruz.

**Genel Talimat:**
"Adana Ocakbaşı Restaurant web sitesinin tüm kod tabanını oluştur.

1.  **Proje Yapısı:**
    *   `/index.html` (Ana Sayfa)
    *   `/about.html` (Hakkımızda)
    *   `/menu.html` (Menü)
    *   `/gallery.html` (Galeri)
    *   `/contact.html` (İletişim)
    *   `/assets/css/style.css` (Tüm stiller)
    *   `/assets/js/main.js` (Tüm scriptler)
    *   `/assets/images/optimized/` (Optimize edilmiş görseller burada)
    *   `/assets/videos/optimized/` (Optimize edilmiş video burada)
    *   `/data/de.json`, `tr.json`, `en.json` (Dil dosyaları)
    *   `/data/menu_image_mapping.json` (Menü-görsel eşleştirme)

2.  **Tasarım ve Stil (`style.css`):**
    *   **Renk Paleti:** Ana Renk: `#D9531E` (Sıcak Turuncu), Arka Plan: `#121212` (Koyu Gri/Siyah), Metin: `#FFFFFF` (Beyaz), Vurgu: `#F0F0F0` (Açık Gri).
    *   **Font:** Google Fonts'tan 'Poppins' ailesini import et. Başlıklar için `font-weight: 600`, paragraflar için `font-weight: 300` kullan.
    *   **Layout:** Tüm sayfalar için CSS Grid ve Flexbox kullanarak tam responsive bir yapı oluştur.

3.  **HTML ve Sayfa İçerikleri:**
    *   **Header:** Tüm sayfalarda sabit (sticky) bir header olsun. Logo solda, navigasyon linkleri (Ana Sayfa, Hakkımızda, Menü, Galeri, İletişim) ortada, dil değiştirici ve "Rezervasyon Yap" butonu sağda yer alsın.
    *   **`index.html` (Ana Sayfa):**
        *   **Hero Bölümü:** Arka planda `hero_video.mp4` videosu otomatik, sessiz ve döngüde oynasın. Üzerinde büyük harflerle "ADANA OCAKBAŞI: LEZZETİN VE GELENEĞİN BULUŞTUĞU YER" başlığı ve altında "Rezervasyon Yap" butonu bulunsun.
    *   **`menu.html` (Menü):**
        *   Menüyü PDF'teki gibi kategorilere ayır (Çorbalar, Salatalar, vb.).
        *   JavaScript ile `menu_image_mapping.json` dosyasını kullanarak, eşleşen yemeklerin yanına küçük, yuvarlak bir görsel ekle.
    *   **`gallery.html` (Galeri):**
        *   `menu_image_mapping.json` içindeki `gallery` dizisindeki tüm resimleri modern bir grid yapısında göster. Tıklandığında resmi tam ekran açan bir lightbox özelliği ekle.

4.  **JavaScript Fonksiyonları (`main.js`):**
    *   **Dil Değiştirici:** Sayfadaki tüm metinleri (`h1`, `p`, `a` vb.) `data-lang-key` attribute'ları ile işaretle. Dil değiştiricide bir dil seçildiğinde, ilgili JSON dosyasını (`de.json`, `tr.json`, `en.json`) `fetch` ile al ve `data-lang-key`'e göre tüm metinleri dinamik olarak güncelle.
    *   **Dinamik İçerik Yükleme:** Menü ve Galeri sayfalarındaki içerikleri ilgili JSON verilerini kullanarak dinamik olarak oluştur.
    *   **Mobil Menü:** Ekran 768px'den küçük olduğunda navigasyonu bir hamburger menüye dönüştür.
    *   **Lazy Loading:** Sayfadaki görsellerin kullanıcı ekranına geldiğinde yüklenmesini (`loading="lazy"` attribute'u ile) sağla.

Bu detaylı plan ve talimatlarla, Warp AI IDE projenin her aşamasını anlayacak ve Adana Ocakbaşı Restaurant için beklentilerinizi karşılayan, profesyonel ve modern bir web sitesi oluşturacaktır.


Elbette, işte projenin tüm detaylarını, hedeflerini, teknik yapısını ve nasıl yönetileceğini anlatan, son derece detaylı ve profesyonel bir `README.md` dosyası. Bu dosyayı projenin ana dizinine eklediğinizde, GitHub'da projenizin vitrini olacak ve hem sizin hem de gelecekte projeye dahil olabilecek herkes için mükemmel bir rehber görevi görecektir.

---

````markdown
# Adana Ocakbaşı Restaurant - Modern Web Sitesi Projesi

Bu repo, Mannheim'da bulunan Adana Ocakbaşı Restaurant için sıfırdan tasarlanan modern, profesyonel ve çok dilli web sitesinin kaynak kodlarını içermektedir. Proje, kullanıcı deneyimini en üst seviyeye çıkarmak, restoranın otantik atmosferini dijitalde yansıtmak ve içerik yönetimini kolaylaştırmak amacıyla geliştirilmiştir.

**Canlı Demo:** [https://adana-ocakbasi-mannheim.vercel.app/](https://adana-ocakbasi-mannheim.vercel.app/) *(Not: Bu link, Vercel'e yüklendikten sonra aktif olacaktır.)*

![Adana Ocakbaşı Web Sitesi Ana Sayfa Görünümü](https://i.imgur.com/your-screenshot-url.png) 
*(Not: Projeyi tamamladıktan sonra buraya ana sayfanın ekran görüntüsünü ekleyin.)*

---

## 🎯 Projenin Hedefleri

-   **Modern ve Etkileyici Tasarım:** Restoranın kalitesini ve atmosferini yansıtan, görsel olarak çekici bir arayüz oluşturmak.
-   **Mobil Uyumluluk (Responsive Design):** Web sitesinin tüm cihazlarda (mobil, tablet, masaüstü) kusursuz bir şekilde çalışmasını sağlamak.
-   **Çoklu Dil Desteği:** Almanya'daki yerel ve uluslararası müşterilere hitap edebilmek için Almanca (varsayılan), Türkçe ve İngilizce dil seçenekleri sunmak.
-   **Kolay İçerik Yönetimi:** Menü, metinler ve görseller gibi içeriklerin kod bilgisi gerektirmeden, basit JSON dosyaları üzerinden güncellenebilmesini sağlamak.
-   **Yüksek Performans:** Görsel ve video optimizasyonu ile sitenin hızlı yüklenmesini ve akıcı bir kullanıcı deneyimi sunmasını garantilemek.

---

## ✨ Öne Çıkan Özellikler

-   **Dinamik Arka Plan Videosu:** Ana sayfada kullanıcıyı karşılayan, iştah açıcı ve profesyonel bir ızgara videosu.
-   **JSON Tabanlı İçerik Sistemi:** Sitedeki tüm metinler (`/data` klasöründeki `de.json`, `tr.json`, `en.json` dosyaları) ve menü/galeri görselleri (`menu_image_mapping.json`) merkezi olarak yönetilir. Bu sayede içerik güncellemek için HTML kodlarına dokunmaya gerek kalmaz.
-   **Otomatik Varlık Optimizasyonu:** Projeye eklenen tüm görseller, bir `ffmpeg` script'i aracılığıyla otomatik olarak farklı ekran boyutları için yeniden boyutlandırılır, web için optimize edilir (`.webp` formatına dönüştürülür) ve kalitesi artırılır.
-   **Yapay Zeka Destekli Görsel Varlıklar:** Sitenin atmosferini güçlendirmek için Diffusion modelleri ile üretilmiş özgün ve sinematik görseller kullanılmıştır.
-   **Modern Fotoğraf Galerisi:** Yemek ve mekan fotoğraflarının sergilendiği, tıklandığında büyüyen (lightbox) şık bir galeri.
-   **SEO Dostu Yapı:** Arama motoru optimizasyonu için semantik HTML etiketleri, dinamik meta etiketleri ve temiz bir kod yapısı kullanılmıştır.

---

## 🛠️ Kullanılan Teknolojiler

-   **Frontend:**
    -   HTML5
    -   CSS3 (Flexbox & CSS Grid)
    -   Vanilla JavaScript (ES6+)
-   **Varlık Optimizasyonu:**
    -   **FFmpeg:** Görselleri ve videoları komut satırından işlemek, yeniden boyutlandırmak ve optimize etmek için.
-   **Deployment:**
    -   Git & GitHub
    -   Vercel

---

## 📂 Proje Yapısı

```
/
├── assets/
│   ├── css/
│   │   └── style.css           # Tüm stil kodları
│   ├── js/
│   │   └── main.js             # Tüm JavaScript fonksiyonları
│   ├── images/
│   │   ├── originals/          # Orijinal, yüksek çözünürlüklü resimlerin konulacağı yer
│   │   └── optimized/          # Script tarafından optimize edilen resimlerin çıktığı yer
│   └── videos/
│       ├── originals/          # Orijinal video dosyasının konulacağı yer
│       └── optimized/          # Script tarafından optimize edilen videonun çıktığı yer
├── data/
│   ├── de.json                 # Almanca dil dosyası
│   ├── en.json                 # İngilizce dil dosyası
│   ├── tr.json                 # Türkçe dil dosyası
│   └── menu_image_mapping.json # Menü ve galeri görsellerini eşleştiren dosya
│
├── index.html                  # Ana Sayfa
├── about.html                  # Hakkımızda Sayfası
├── menu.html                   # Menü Sayfası
├── gallery.html                # Galeri Sayfası
├── contact.html                # İletişim Sayfası
│
├── optimize_assets.sh          # Görsel ve videoları optimize eden Bash script'i
└── README.md                   # Bu dosya
```

---

## 🚀 Kurulum ve Başlatma

Bu projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin.

1.  **Projeyi Klonlayın:**
    ```bash
    git clone https://github.com/KULLANICI_ADINIZ/adana-restaurant-website.git
    cd adana-restaurant-website
    ```

2.  **Varlıkları Hazırlayın:**
    -   Tüm orijinal, yüksek çözünürlüklü fotoğraflarınızı `assets/images/originals/` klasörüne kopyalayın.
    -   Orijinal videonuzu `assets/videos/originals/` klasörüne kopyalayın.

3.  **Varlıkları Optimize Edin:**
    -   Projenin düzgün çalışması için `ffmpeg`'in bilgisayarınızda yüklü olması gerekmektedir.
    -   Terminalde aşağıdaki script'i çalıştırın. Bu işlem, `originals` klasöründeki tüm varlıkları işleyerek `optimized` klasörüne optimize edilmiş versiyonlarını oluşturacaktır.
    ```bash
    bash ./optimize_assets.sh
    ```

4.  **Projeyi Tarayıcıda Görüntüleyin:**
    -   Bu bir statik web sitesi olduğu için bir sunucuya ihtiyaç duymaz. Ancak, en iyi deneyim için VS Code'daki **Live Server** eklentisini kullanmanız önerilir.
    -   `index.html` dosyasına sağ tıklayıp "Open with Live Server" seçeneğini seçerek projeyi tarayıcıda canlı olarak görüntüleyebilirsiniz.

---

## 🔄 İçerik Nasıl Güncellenir?

Bu projenin en büyük avantajı, içerik güncellemenin çok kolay olmasıdır.

#### Metinleri Değiştirmek İçin:

1.  `/data` klasöründeki `de.json`, `tr.json` ve `en.json` dosyalarını açın.
2.  Değiştirmek istediğiniz metnin anahtarını (key) bulun ve karşısındaki değeri (value) güncelleyin.
    -   **Örnek:** Ana sayfadaki başlığı değiştirmek için `tr.json` dosyasında `hero.title` anahtarının karşılığını düzenlemeniz yeterlidir.

#### Menüye Yeni Bir Ürün Eklemek İçin:

1.  **Metinleri Ekleyin:**
    -   `de.json`, `tr.json` ve `en.json` dosyalarına yeni menü ürününüz için bir anahtar ve değer ekleyin. (Örn: `"menu_new_kebab": "Yeni Kebap Çeşidi"`)
2.  **Görseli Ekleyin:**
    -   Yeni ürünün fotoğrafını `assets/images/originals/` klasörüne ekleyin (Örn: `yeni_kebap.jpg`).
3.  **Görseli Eşleştirin:**
    -   `data/menu_image_mapping.json` dosyasını açın ve yeni ürününüzün numarasını ve görsel dosya adını ekleyin. (Örn: `"124": "yeni_kebap.jpg"`)
4.  **Optimizasyonu Çalıştırın:**
    -   Yeni görselin optimize edilmiş versiyonlarını oluşturmak için terminalde `bash ./optimize_assets.sh` komutunu tekrar çalıştırın.

Değişiklikleriniz web sitesine otomatik olarak yansıyacaktır.

---

## ☁️ Vercel ile Yayınlama

Projenizi canlıya almak son derece basittir:

1.  **GitHub'a Yükleyin:** Projenizi bir GitHub deposuna yükleyin.
2.  **Vercel'e Bağlanın:** Vercel.com'a gidin ve GitHub hesabınızla giriş yapın.
3.  **Projeyi Import Edin:** "Add New... > Project" seçeneği ile GitHub deponuzu Vercel'e tanıtın.
4.  **Deploy Edin:** Vercel, projenin statik bir site olduğunu otomatik olarak algılayacaktır. "Deploy" butonuna tıklayın.
5.  **Hazır!** Birkaç dakika içinde siteniz `.vercel.app` uzantılı bir adreste canlıya alınacaktır. Dilerseniz daha sonra kendi alan adınızı Vercel paneli üzerinden kolayca bağlayabilirsiniz.
````


Harika bir ekleme! Menünün PDF'ini siteye "interaktif" bir şekilde eklemek, kullanıcı deneyimini zenginleştirmek için çok önemlidir. Sadece bir indirme linki vermek yerine, modern ve profesyonel bir web sitesine yakışacak şekilde birkaç farklı ve daha iyi yöntemimiz var.

Size en profesyonel çözümü ve bunun nasıl yapılacağına dair Warp AI IDE için talimatları sunacağım.

---

### **En İyi ve En Profesyonel Çözüm: Menüyü HTML Olarak Oluşturmak + PDF İndirme Seçeneği**

Bu yöntem, PDF'in içeriğini doğrudan web sayfasının bir parçası haline getirir. Bu, en "interaktif", en hızlı ve en mobil uyumlu çözümdür.

**Neden En İyisi Bu?**
*   **Mobil Uyumluluk:** Kullanıcıların PDF içinde parmaklarıyla sürekli yakınlaştırma yapmasına gerek kalmaz. Menü, telefon ekranına mükemmel şekilde sığar.
*   **Hız:** Sayfa, büyük bir PDF dosyasını yüklemek yerine sadece metin yüklediği için çok daha hızlı açılır.
*   **SEO (Arama Motoru Optimizasyonu):** Google gibi arama motorları, menüdeki yemek isimlerini ("Adana Kebap", "Mercimek Çorbası" vb.) okuyabilir ve dizine ekleyebilir. Bu, restoranınızın internette daha kolay bulunmasını sağlar.
*   **İnteraktiflik:** Kategorilere tıklandığında ilgili bölüme yumuşak bir şekilde kaydırma (smooth scroll) veya sadece o kategoriyi gösterme gibi filtreleme özellikleri eklenebilir.
*   **Tasarım Bütünlüğü:** Menü, sitenin geri kalanıyla aynı yazı tipi, renk ve tasarıma sahip olur, bu da profesyonel bir görünüm sağlar.

Ayrıca, isteyen kullanıcıların menüyü kaydetmesi veya yazdırması için sayfanın üst kısmına "Menüyü PDF Olarak İndir" butonu ekleriz. Böylece her iki dünyanın da en iyi yanlarını birleştirmiş oluruz.

---

### **Warp AI IDE için Uygulama Talimatları**

**Talimat 1: PDF İçeriğini Yapısal Veriye (JSON) Dönüştürme**

"Mevcut `Adana_Speisekarte_230504_web.pdf` dosyasının OCR ile taranmış metin içeriğini kullanarak, tüm menüyü barındıran bir `menu.json` dosyası oluştur. Bu dosya, kategorilere ayrılmış ve her ürün için isim, açıklama, fiyat ve etiketler (vegan/vejetaryen) içeren yapısal bir formatta olmalıdır."

**`/data/menu.json` Dosyasının İçeriği:**

```json
{
  "categories": [
    {
      "key": "suppen",
      "title": { "de": "Suppen", "tr": "Çorbalar", "en": "Soups" },
      "items": [
        { "id": "020", "name": "Mercimek Çorbası", "desc": "Linsensuppe", "price": "7,00 €", "tags": ["vegetarisch"] },
        { "id": "021", "name": "İşkembe Çorbası", "desc": "Kuttelsuppe", "price": "8,00 €", "tags": [] },
        { "id": "022", "name": "Kelle Paça Çorbası", "desc": "Lammkopfsuppe", "price": "8,00 €", "tags": [] },
        { "id": "023", "name": "Beykoz Çorbası", "desc": "Kuttel- & Lammkopfsuppe", "price": "8,50 €", "tags": [] }
      ]
    },
    {
      "key": "salate",
      "title": { "de": "Salate", "tr": "Salatalar", "en": "Salads" },
      "items": [
        { "id": "030", "name": "Beilagen Salat", "desc": "Mix aus Blattsalat, Tomaten, Paprika, Gurken, Karotten", "price": "6,00 €", "tags": ["vegan"] },
        { "id": "031", "name": "Adana Kebap Salatası", "desc": "Zwiebeln, Tomaten, Petersilie", "price": "9,00 €", "tags": ["vegan"] },
        { "id": "033", "name": "Çoban Salatası", "desc": "Tomaten, Gurken, rote Zwiebeln, Petersilie, Olivenöl", "price": "10,50 €", "tags": ["vegan"] }
      ]
    },
    {
      "key": "kalteVorspeisen",
      "title": { "de": "Kalte Vorspeisen", "tr": "Soğuk Mezeler", "en": "Cold Appetizers" },
      "items": [
        { "id": "050", "name": "Kavun", "desc": "Honigmelone", "price": "8,50 €", "tags": ["vegan"] },
        { "id": "051", "name": "Beyaz Peynir", "desc": "100% Schafskäse", "price": "9,50 €", "tags": ["vegetarisch"] },
        { "id": "056", "name": "Humus", "desc": "Kichererbsen, Tahin (Sesampaste), Kreuzkümmel, Zitronensaft, Olivenöl, Knoblauch", "price": "8,50 €", "tags": ["vegan"] }
      ]
    },
    {
      "key": "adanaKebaps",
      "title": { "de": "Adana Kebaps", "tr": "Adana Kebapları", "en": "Adana Kebabs" },
      "items": [
        { "id": "090", "name": "Adana Kebap", "desc": "Gegrillter Lammhackfleischspieß (scharf) dazu gegrillte Tomaten & Paprika, dazu Reis und Steak House Pommes", "price": "18,50 €", "tags": [] },
        { "id": "091", "name": "Urfa Kebap", "desc": "Gegrillter Lammhackfleischspieß (mild) dazu gegrillte Tomaten & Paprika, dazu Reis und Steak House Pommes", "price": "18,50 €", "tags": [] },
        { "id": "096", "name": "Beyti Kebap", "desc": "Gegrillter Lammhackfleischspieß, in Yufka gewickelt, Knoblauch- Joghurt-Soße", "price": "22,50 €", "tags": [] }
      ]
    }
    // ... Diğer tüm kategoriler ve ürünler bu şekilde eklenecek ...
  ]
}
```

**Talimat 2: `menu.html` Sayfasını ve JavaScript Mantığını Oluşturma**

"Şimdi `menu.html` sayfasını oluştur. Bu sayfa, menü kategorilerinin listelendiği bir yan bar (veya üstte butonlar) ve menü içeriğinin gösterileceği ana bir bölüm içermelidir. `main.js` içindeki bir fonksiyon aracılığıyla, az önce oluşturulan `menu.json` dosyasını `fetch` ile oku ve içeriği dinamik olarak HTML'e dönüştürerek sayfaya yerleştir.

**JavaScript Mantığı (`main.js` içinde):**
1.  Sayfa yüklendiğinde `menu.json` ve `menu_image_mapping.json` dosyalarını al.
2.  `menu.json` içindeki her kategori için bir başlık (`<h2>`) oluştur.
3.  Her kategori içindeki her `item` için bir `div` oluştur. Bu `div` içinde ürün adı, açıklaması, fiyatı ve varsa `menu_image_mapping.json`'dan gelen küçük resmi bulunsun.
4.  Kategori butonlarına tıklandığında, sadece o kategoriye ait ürünlerin gösterilmesini sağlayan bir filtreleme mantığı ekle.
5.  Sayfanın en üstüne, `Adana_Speisekarte_230504_web.pdf` dosyasına doğrudan link veren, şık tasarımlı bir 'Menüyü PDF Olarak İndir' butonu ekle."

---

### **Alternatif (Daha Az Önerilen) Çözüm: PDF'i Sayfaya Gömme**

Eğer çok hızlı bir çözüm isteniyorsa, PDF dosyası bir `<iframe>` veya `<embed>` etiketi ile doğrudan bir web sayfasına gömülebilir.

**Neden Daha Az Önerilir?**
*   Mobil cihazlarda kullanımı çok zordur.
*   Yüklenmesi yavaştır.
*   SEO için hiçbir faydası yoktur.
*   Sitenin genel tasarımıyla uyumsuz görünebilir.

**Warp AI IDE için Talimatı:**
"Eğer bu yöntem tercih edilirse, `menu.html` sayfasının içine aşağıdaki `<iframe>` kodunu yerleştir. PDF dosyasını `/assets/pdf/` klasörüne taşı."

```html
<style>
  .pdf-container {
    width: 100%;
    height: 80vh; /* Ekran yüksekliğinin %80'i */
    border: 1px solid #ccc;
  }
</style>

<div class="pdf-container">
  <iframe 
    src="/assets/pdf/Adana_Speisekarte_230504_web.pdf" 
    width="100%" 
    height="100%" 
    style="border: none;">
    <p>Tarayıcınız PDF görüntülemeyi desteklemiyor. 
       <a href="/assets/pdf/Adana_Speisekarte_230504_web.pdf">Menüyü indirmek için buraya tıklayın.</a>
    </p>
  </iframe>
</div>
```

**Sonuç olarak, kesinlikle 1. Çözüm'ü (HTML Menü + PDF Linki) tavsiye ediyorum.** Bu, projenizin genel kalitesi ve profesyonelliği ile mükemmel bir uyum sağlayacaktır.
