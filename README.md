# Akademik Performans İzleyici

Bu proje, Etkileşimli Web Arayüzü dersi için hazırladığım dönem uygulamasıdır. Temel amacı, öğrencilerin ders, ödev ve not takiplerini tek bir ekrandan, karmaşadan uzak bir şekilde yapabilmelerini sağlamaktır.

Projeyi kodlarken tamamen Vanilla JavaScript kullandım ve her şeyi Nesne Yönelimli Programlama (OOP) mantığıyla sınıflara (class) böldüm. Herhangi bir veritabanı kullanmadım, tüm kayıtlar doğrudan tarayıcının LocalStorage'ında tutuluyor. Yani sayfayı yenileseniz veya kapatsanız bile eklediğiniz notlar kaybolmuyor.

## Projede Neler Var?

- **Arayüz:** TailwindCSS kullanarak olabildiğince sade ve kurumsal bir görünüm elde etmeye çalıştım. Ayrıca göz yormaması için bir karanlık tema (dark mode) seçeneği de ekledim; sağ üstteki butondan kolayca geçiş yapılabiliyor.
- **Ders ve Not Takibi:** Yeni bir ders ekleyebiliyor, bu derse ait vize ve final notlarını girebiliyorsunuz. Sistem ortalamayı ve üniversite standartlarına göre harf notunu (AA, BA, FF vs.) kendisi hesaplıyor.
- **Ödev Yönetimi:** Derslere ödev tanımlayıp teslim tarihlerini girebiliyorsunuz. Teslim tarihi yaklaşan veya geçen ödevler tablolarda otomatik olarak renkli bir şekilde uyarılıyor. Ayrıca üst kısımda tüm ödevlerin yüzde kaçını tamamladığınızı gösteren bir ilerleme çubuğu var.
- **Grafikler:** Eklenen notların ortalamalarını yan yana görebilmek için Chart.js ile ufak bir istatistik grafiği entegre ettim.
- **İlişkisel Veri (Cascade Delete):** Eğer bir dersi silerseniz, o derse ait notlar ve ödevler de çöplük yaratmaması adına otomatik olarak sistemden siliniyor.
- **Yedekleme:** İsteyen kullanıcılar "Dışa Aktar" butonuyla tüm verilerini bir json dosyası olarak indirebilir ve farklı bir bilgisayarda tekrar yükleyebilir.

## Kullanılan Teknolojiler

- HTML5 ve Vanilla JavaScript (ES6+ Modül yapısı)
- TailwindCSS (Arayüz tasarımı)
- Chart.js (Grafikler)
- FontAwesome (İkonlar)

## Nasıl Çalıştırılır?

Projede import/export şeklinde JS modülleri kullandığım için doğrudan index.html dosyasına çift tıklayarak açarsanız tarayıcıların güvenlik engeline (CORS) takılırsınız. Bu yüzden dosyaları bir yerel sunucu (localhost) üzerinden çalıştırmanız gerekiyor.

Eğer Visual Studio Code kullanıyorsanız en kolayı "Live Server" eklentisini indirip index.html dosyasına sağ tıklayarak "Open with Live Server" demektir. Alternatif olarak bilgisayarınızda Node.js varsa terminalden proje klasöründe `npx serve` komutunu verebilirsiniz.

Projeyi incelemek veya indirmek için:
https://github.com/C17H19NO3-SS/odev