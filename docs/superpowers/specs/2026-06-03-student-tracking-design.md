# Proje Tasarım Belgesi: Öğrenci Ödev ve Not Takip Sistemi

**Tarih:** 2026-06-03
**Durum:** Taslak
**Teknolojiler:** HTML5, CSS3 (Vanilla), JavaScript (ES6+ OOP), LocalStorage

## 1. Genel Bakış
Bu proje, öğrencilerin akademik süreçlerini (dersler, ödevler, notlar) yönetebilecekleri, modern, minimalist ve kullanıcı dostu bir web uygulamasıdır. Uygulama, çok sayfalı (multi-page) bir yapıya sahip olacak ve veriler tarayıcı üzerinde `LocalStorage` ile saklanacaktır.

## 2. Mimari Tasarım (OOP)
Uygulama, sorumlulukların ayrıştırıldığı Nesne Tabanlı Programlama (OOP) prensiplerine göre inşa edilecektir.

### 2.1. Çekirdek Sınıflar (Core)
*   **`StorageManager`**: Verilerin `LocalStorage` üzerine yazılması, okunması ve silinmesi işlemlerini yönetir.
*   **`AcademicManager`**: Merkezi iş mantığı sınıfıdır. Dersler, ödevler ve notlar arasındaki ilişkileri yönetir, ortalama hesaplamalarını yapar.
*   **`ThemeManager`**: Açık ve koyu tema geçişlerini yönetir, kullanıcı tercihini bellekte tutar.

### 2.2. Arayüz Sınıfları (UI)
*   **`BaseUI`**: Tüm sayfalarda ortak olan (navigasyon, tema butonu, bildirimler) UI işlemlerini içeren temel sınıftır.
*   **`DashboardUI`**, **`CourseUI`**, **`AssignmentUI`**, **`GradeUI`**: Her sayfanın kendine has DOM manipülasyonlarını (tablo doldurma, form işleme) yöneten sınıflardır.

## 3. Veri Modelleri
*   **Course**: `{ id, name, instructor, credit }`
*   **Assignment**: `{ id, courseId, title, dueDate, status }`
*   **Grade**: `{ id, courseId, midterm, final, average }`

## 4. Kullanıcı Deneyimi (UX) ve Tasarım
*   **Tema:** Modern ve minimalist. Hem "Açık" hem "Koyu" tema desteği (CSS Variables ile).
*   **Navigasyon:** Üstte sabit menü (Header).
*   **Bildirimler:** İşlem sonrası ekranın sağ alt köşesinde çıkan geçici toast mesajları.
*   **Dashboard:** Toplam ders, aktif ödev ve genel not ortalamasını gösteren özet kartları.

## 5. Dosya Yapısı
```text
/
├── index.html (Dashboard)
├── courses.html
├── assignments.html
├── grades.html
├── css/
│   └── styles.css
└── js/
    ├── app.js (Başlatıcı)
    ├── core/
    │   ├── Storage.js
    │   └── AcademicManager.js
    ├── ui/
    │   ├── Theme.js
    │   ├── BaseUI.js
    │   ├── DashboardUI.js
    │   ├── CourseUI.js
    │   ├── AssignmentUI.js
    │   └── GradeUI.js
    └── models/
        ├── Course.js
        ├── Assignment.js
        └── Grade.js
```

## 6. Başarı Kriterleri
*   Verilerin sayfa yenilense veya tarayıcı kapatılsa bile korunması.
*   OOP yapısının tutarlı ve okunabilir olması.
*   Koyu/Açık tema geçişinin sorunsuz çalışması.
*   Tüm CRUD (Ekleme, Listeleme, Güncelleme, Silme) işlemlerinin hatasız gerçekleşmesi.
