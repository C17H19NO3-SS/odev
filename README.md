# Akademik Performans İzleyici 🎓

Etkileşimli Web Arayüzü dersi kapsamında; öğrencilerin ders, ödev ve notlarını düzenli ve profesyonel bir şekilde takip edebileceği, **Nesne Yönelimli Programlama (OOP)** mimarisiyle tasarlanmış modern bir web uygulamasıdır.

## 🚀 Proje Özellikleri

- **Modern ve Kurumsal Arayüz:** TailwindCSS ile hazırlanmış temiz (Slate temalı) arayüz tasarımı.
- **Karanlık Tema (Dark Mode):** Kullanıcı tercihini hatırlayan, pürüzsüz geçişli tam karanlık tema desteği.
- **Modüler OOP Mimarisi:** ES6 Modülleri kullanılarak yazılmış sınıflar (`Course`, `Assignment`, `Grade`, `StorageService`, `UIService`).
- **LocalStorage Entegrasyonu:** Sayfa yenilendiğinde verilerin kaybolmamasını sağlayan tarayıcı tabanlı depolama.
- **İlişkisel Silme (Cascade Delete):** Bir ders silindiğinde, o derse ait olan ödevlerin ve notların da sistemden otomatik temizlenmesi.
- **Harf Notu Hesaplama:** Üniversite standartlarına göre (AA, BA, FF vb.) not ortalamasından otomatik harf notu çıkarımı.
- **Görsel İstatistikler:**
  - **Chart.js** ile ders ortalamalarının sütun grafiği üzerinden izlenmesi.
  - Ödev tamamlanma oranını gösteren animasyonlu **İlerleme Çubuğu (Progress Bar)**.
- **Dinamik Tablo Yönetimi:**
  - Tablo başlıklarına tıklayarak verileri A'dan Z'ye veya büyükten küçüğe sıralama (Sorting).
  - Anlık arama (Search) ve duruma göre (Tamamlandı/Bekliyor) filtreleme özellikleri.
- **Akıllı Tarih Uyarıları:** Son teslim tarihi yaklaşan veya geçmiş olan ödevlerin renklendirilerek vurgulanması.
- **Veri Yedekleme:** Tüm sistemdeki verilerin `.json` formatında dışa aktarılması (Export) ve sonradan tekrar içe aktarılabilmesi (Import).

## 🛠️ Kullanılan Teknolojiler

- **HTML5:** Semantik sayfa yapısı
- **TailwindCSS (CDN):** Hızlı, modern ve responsive stil yönetimi
- **Vanilla JavaScript (ES6+):** Sınıf bazlı (Class) ve Modüler yapı
- **Chart.js:** Veri görselleştirme grafikleri
- **FontAwesome:** Vektörel ikonlar

## 📂 Proje Dizin Yapısı

```text
/
├── index.html                  # Uygulama ana ekranı ve arayüz yapısı
└── assets/
    └── js/
        ├── app.js              # Uygulama ana Controller'ı ve Event yöneticisi
        ├── models/
        │   ├── Course.js       # Ders veri modeli
        │   ├── Assignment.js   # Ödev veri modeli
        │   └── Grade.js        # Not ve ortalama hesaplama veri modeli
        └── services/
            ├── StorageService.js # LocalStorage CRUD işlemleri
            └── UIService.js      # DOM manipülasyonu, grafikler ve rendering
```

## ⚙️ Kurulum ve Çalıştırma

Projede JavaScript ES6 Modülleri (`import / export`) kullanılmıştır. Tarayıcıların güvenlik politikaları (CORS) gereği, bu tür dosyalar doğrudan bilgisayardaki dizinden (`file://` protokolü ile) çalıştırılamaz. Uygulamayı denemek için projeyi yerel bir HTTP sunucusu üzerinden çalıştırmanız gerekir.

### Yöntem 1: VS Code üzerinden (En Kolay)
1. Projeyi Visual Studio Code ile açın.
2. Eklentiler (Extensions) bölümünden **"Live Server"** eklentisini kurun.
3. `index.html` dosyasına sağ tıklayın ve **"Open with Live Server"** seçeneğine tıklayın.

### Yöntem 2: Terminal / Komut Satırı üzerinden
Eğer bilgisayarınızda Node.js, Python veya Bun kuruluysa, terminal üzerinden proje dizininde şu komutlardan birini çalıştırabilirsiniz:

- **Node.js (npx) ile:** `npx serve` veya `npx http-server`
- **Bun ile:** `bun --bun serve` veya `bunx serve`
- **Python ile:** `python -m http.server`

Daha sonra terminalde belirtilen yerel adrese (Örn: `http://localhost:3000` veya `http://127.0.0.1:8000`) tarayıcınızdan giderek uygulamayı kullanabilirsiniz.

---
*Bu proje, Etkileşimli Web Arayüzü dersi uygulaması olarak geliştirilmiştir.*