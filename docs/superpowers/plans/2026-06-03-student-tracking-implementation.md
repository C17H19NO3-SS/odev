# Öğrenci Ödev ve Not Takip Sistemi Uygulama Planı

> **Agent çalışanları için:** GEREKLİ ALT YETENEK: Bu planı görev görev uygulamak için `superpowers:subagent-driven-development` (önerilir) veya `superpowers:executing-plans` kullanın. Adımlar takip için onay kutusu (`- [ ]`) söz dizimini kullanır.

**Hedef:** Nesne tabanlı JavaScript, LocalStorage ve modern bir arayüz kullanarak öğrencilerin derslerini, ödevlerini ve notlarını takip edebilecekleri çok sayfalı bir web uygulaması oluşturmak.

**Mimari:** Uygulama, sorumlulukların ayrıldığı (Core, UI, Models) bir sınıf yapısı üzerine kurulacaktır. `LocalStorage` merkezi bir `StorageManager` üzerinden yönetilecek, tüm iş mantığı `AcademicManager` içinde toplanacak ve her sayfa kendi UI sınıfı tarafından kontrol edilecektir.

**Teknoloji Yığını:** HTML5, CSS3 (CSS Değişkenleri ile Tema Desteği), Vanilla JavaScript (ES6+ Sınıfları).

---

### Görev 1: Temel Dosya Yapısının ve CSS Değişkenlerinin Kurulumu

**Dosyalar:**
- Oluştur: `css/styles.css`
- Oluştur: `index.html` (Temel iskelet)

- [ ] **Adım 1: CSS Değişkenlerini ve Temel Stilleri Tanımla**
Açık ve koyu tema için CSS değişkenlerini `css/styles.css` içinde oluşturun.

```css
:root {
    --bg-color: #ffffff;
    --text-color: #333333;
    --primary-color: #3498db;
    --card-bg: #f8f9fa;
    --border-color: #dddddd;
}

[data-theme="dark"] {
    --bg-color: #1a1a1a;
    --text-color: #f5f5f5;
    --primary-color: #3498db;
    --card-bg: #2d2d2d;
    --border-color: #444444;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    transition: background-color 0.3s, color 0.3s;
}
```

- [ ] **Adım 2: index.html İskeletini Oluştur**
Navigasyon ve tema değiştirme butonu içeren temel yapıyı kurun.

- [ ] **Adım 3: Commit**
`git add css/styles.css index.html && git commit -m "chore: temel dosya yapısı ve css değişkenleri"`

---

### Görev 2: Çekirdek (Core) Sınıfların Uygulanması

**Dosyalar:**
- Oluştur: `js/core/Storage.js`
- Oluştur: `js/core/Theme.js`

- [ ] **Adım 1: StorageManager Sınıfını Yaz**
`LocalStorage` işlemlerini yöneten sınıfı oluşturun.

```javascript
export class StorageManager {
    static get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }
    static set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
}
```

- [ ] **Adım 2: ThemeManager Sınıfını Yaz**
Tema geçişlerini yöneten sınıfı oluşturun.

```javascript
export class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.applyTheme();
    }
    toggle() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
    }
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
    }
}
```

- [ ] **Adım 3: Commit**
`git add js/core/Storage.js js/core/Theme.js && git commit -m "feat: çekirdek sınıflar (Storage ve Theme)"`

---

### Görev 3: Veri Modellerinin (Models) Oluşturulması

**Dosyalar:**
- Oluştur: `js/models/Course.js`
- Oluştur: `js/models/Assignment.js`
- Oluştur: `js/models/Grade.js`

- [ ] **Adım 1: Modelleri Tanımla**
`Course`, `Assignment` ve `Grade` sınıflarını oluşturun.

- [ ] **Adım 2: Commit**
`git add js/models/ && git commit -m "feat: veri modelleri"`

---

### Görev 4: AcademicManager (İş Mantığı) Sınıfının Uygulanması

**Dosyalar:**
- Oluştur: `js/core/AcademicManager.js`

- [ ] **Adım 1: AcademicManager Sınıfını Yaz**
Tüm verileri yöneten ve hesaplamaları yapan merkezi sınıfı oluşturun. Ders ekleme, silme, ödev takibi ve not ortalaması hesaplama metodlarını ekleyin.

- [ ] **Adım 2: Commit**
`git add js/core/AcademicManager.js && git commit -m "feat: merkezi akademik yönetim sınıfı"`

---

### Görev 5: UI ve Sayfaların Oluşturulması

**Dosyalar:**
- Oluştur: `courses.html`, `assignments.html`, `grades.html`
- Oluştur: `js/ui/BaseUI.js`
- Oluştur: `js/ui/CourseUI.js`, `js/ui/AssignmentUI.js`, `js/ui/GradeUI.js`, `js/ui/DashboardUI.js`

- [ ] **Adım 1: BaseUI Sınıfını Yaz**
Ortak UI elementlerini (navigasyon, tema butonu) kontrol eden sınıfı oluşturun.

- [ ] **Adım 2: Sayfa Özel UI Sınıflarını ve HTML İçeriklerini Yaz**
Her sayfa için tablo listeleme, form gönderme ve güncelleme mantığını kurun.

- [ ] **Adım 3: app.js ile Başlatma**
`js/app.js` dosyasında sayfa türüne göre ilgili UI sınıfını başlatın.

- [ ] **Adım 4: Commit**
`git add . && git commit -m "feat: arayüz ve sayfa uygulamaları"`

---

### Görev 6: Test ve Doğrulama

- [ ] **Adım 1: Manuel Testler**
- Ders ekleme/silme çalışıyor mu?
- Ödev durumu güncelleniyor mu?
- Not ortalaması doğru hesaplanıyor mu?
- Tema değişikliği kalıcı mı?
- Sayfalar arası veri tutarlılığı var mı?

- [ ] **Adım 2: Son Kontroller**
Kod düzenini ve yorum satırlarını kontrol edin.
