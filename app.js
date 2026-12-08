// 1. PDF DOSYALARINDAN ÇIKARILAN TÜM PROJE VERİLERİ VE SUNUM DETAYLARI
const PROJECTS = [
  {
    id: "cargotrack",
    category: "fullstack",
    badge: "Full-Stack Web",
    date: "Temmuz 2025",
    role: "Full-Stack Developer (ASP.NET Core, React, TypeScript)",
    title: "CargoTrack – Logistics & Cargo Tracking Web Application",
    shortDesc:
      "Gönderi oluşturma, takip numarasıyla sorgulama, durum güncelleme ve gönderi/kullanıcı listelerini tek panelde bir araya getiren kargo yönetim uygulaması.",
    fullOverview:
      "CargoTrack (BRH Cargo), kargo gönderilerinin oluşturulması ve takip numarasıyla sorgulanması için geliştirilen bir lojistik yönetim uygulamasıdır. Ekran görüntülerinde genel bakış metrikleri, gönderi oluşturma formu, kargo listeleri, durum güncelleme ve kullanıcı yönetimi akışları yer alır.",
    highlights: [
      "Gönderi Oluşturma: Gönderici/alıcı seçimi, ürün bilgileri, adet, koli, ağırlık, tarih ve açıklama alanları.",
      "Takip ve Durum Güncelleme: Takip numarasıyla gönderi arama; oluşturuldu, teslim edildi, hasarlı veya kayıp durumlarını görüntüleme.",
      "Kargo Yönetimi: Tüm kargoları durum filtresi ve aramayla listeleme; gönderi detaylarını inceleme.",
      "Yönetim Paneli: Toplam gönderi, teslimat ve sorun metrikleri ile kullanıcı/rol yönetimi."
    ],
    architecture: [
      "Backend: ASP.NET Core Web API (C#), RESTful servisler ve PostgreSQL ilişkisel veritabanı.",
      "Frontend: React, TypeScript ve TailwindCSS ile duyarlı (responsive) yönetim arayüzü.",
      "Güvenlik & Kimlik Doğrulama: Çoklu giriş seçenekleri ve rol tabanlı erişim kontrolü."
    ],
    tags: ["ASP.NET Core", "React", "TypeScript", "PostgreSQL", "TailwindCSS", "REST API"],
    coverImage: "images/cargotrack/cargotrack.png",
    coverSvg: `
      <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="url(#cg1)"/>
        <rect x="36" y="34" width="528" height="272" rx="14" fill="#f8fafc"/>
        <rect x="36" y="34" width="120" height="272" rx="14" fill="#eff6ff"/>
        <text x="54" y="66" fill="#1d4ed8" font-family="Inter,sans-serif" font-weight="800" font-size="14">BRH Cargo</text>
        <rect x="48" y="84" width="96" height="24" rx="6" fill="#dbeafe"/>
        <text x="58" y="100" fill="#1e40af" font-family="Inter,sans-serif" font-weight="600" font-size="11">Dashboard</text>
        <text x="58" y="126" fill="#64748b" font-family="Inter,sans-serif" font-size="11">Create Shipment</text>
        <text x="58" y="148" fill="#64748b" font-family="Inter,sans-serif" font-size="11">Tracking</text>
        <text x="58" y="170" fill="#64748b" font-family="Inter,sans-serif" font-size="11">All Cargos</text>
        <text x="176" y="68" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="18">Dashboard</text>
        <rect x="176" y="84" width="115" height="58" rx="8" fill="#dbeafe"/>
        <text x="188" y="104" fill="#1e3a8a" font-family="Inter,sans-serif" font-size="10">Total Shipments</text>
        <text x="188" y="130" fill="#1d4ed8" font-family="Inter,sans-serif" font-weight="800" font-size="22">5</text>
        <rect x="303" y="84" width="115" height="58" rx="8" fill="#dcfce7"/>
        <text x="315" y="104" fill="#14532d" font-family="Inter,sans-serif" font-size="10">Delivered</text>
        <text x="315" y="130" fill="#15803d" font-family="Inter,sans-serif" font-weight="800" font-size="22">0</text>
        <rect x="430" y="84" width="118" height="58" rx="8" fill="#fee2e2"/>
        <text x="442" y="104" fill="#7f1d1d" font-family="Inter,sans-serif" font-size="10">Issues</text>
        <text x="442" y="130" fill="#b91c1c" font-family="Inter,sans-serif" font-weight="800" font-size="22">1</text>
        <rect x="176" y="158" width="372" height="128" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
        <text x="190" y="180" fill="#334155" font-family="Inter,sans-serif" font-weight="700" font-size="12">Recent Shipments (16F263D5 · 3501AC89)</text>
        <rect x="190" y="194" width="344" height="32" rx="6" fill="#f8fafc"/>
        <text x="200" y="214" fill="#2563eb" font-family="JetBrains Mono,monospace" font-size="11">1 sub-cargo · 16F263D5  |  Status: Created</text>
        <rect x="190" y="234" width="344" height="32" rx="6" fill="#f8fafc"/>
        <text x="200" y="254" fill="#2563eb" font-family="JetBrains Mono,monospace" font-size="11">2 sub-cargo · 3501AC89  |  Status: Created</text>
      </svg>
    `,
    screens: [
      { title: "1. CargoTrack Ana Sayfası", caption: "Kargo takibine, girişe ve hesap oluşturmaya yönlendiren tanıtım ekranı.", imageSrc: "images/cargotrack/cargotrack.png" },
      { title: "2. Yönetici Paneli", caption: "Toplam gönderi, teslim edilen ve sorunlu kargo sayılarıyla son gönderileri gösteren özet ekranı.", imageSrc: "images/cargotrack/image_original%20(1).png" },
      { title: "3. Gönderi Oluşturma", caption: "Gönderici ve alıcı seçimi; ürün, müşteri kodu, adet, koli, ağırlık, tarih, açıklama ve görsel alanları.", imageSrc: "images/cargotrack/image_original%20(2).png" },
      { title: "4. Kargo Takip", caption: "Takip numarası girerek bir gönderinin mevcut durumunu ve geçmişini sorgulama ekranı.", imageSrc: "images/cargotrack/image_original%20(3).png" },
      { title: "5. Kargo Durumu Güncelleme", caption: "Takip numarasıyla kargo bulma ve gönderi durumunu güncelleme arayüzü.", imageSrc: "images/cargotrack/image_original%20(4).png" },
      { title: "6. Tüm Kargolar", caption: "Gönderileri takip numarası, ürün, gönderici/alıcı ve durum bilgileriyle filtreleyip listeleme.", imageSrc: "images/cargotrack/image_original%20(5).png" },
      { title: "7. Kullanıcı Yönetimi", caption: "Kayıtlı kullanıcıları görüntüleme, arama ve kullanıcı işlemlerini yönetme ekranı.", imageSrc: "images/cargotrack/image_original%20(6).png" },
      { title: "8. Giriş Ekranı", caption: "E-posta ve parola ile kullanıcı girişi.", imageSrc: "images/cargotrack/image_original.png" }
    ]
  },

  {
    id: "community-management",
    category: "fullstack",
    badge: "Full-Stack Web",
    date: "Temmuz 2025",
    role: "Full-Stack Developer (ASP.NET Core & Vue.js)",
    title: "Topluluk Yönetim Sistemi – University Clubs Platform",
    shortDesc:
      "Öğrenci topluluklarını, etkinlikleri, danışman onaylarını, üye profillerini ve kulüp giderlerini farklı kullanıcı panellerinden yönetmeye yönelik web platformu.",
    fullOverview:
      "Topluluk Yönetim Sistemi; öğrenci ve danışman panelleri üzerinden toplulukları ve etkinlikleri görüntüleme, etkinlik başvurularını yönetme, üye profillerine erişme ve kulüp maliyetlerini takip etme akışlarını bir araya getirir. Ekranlarda ayrıca giriş/kayıt, topluluk düzenleme, etkinlik arama ve güvenlik ayarları bölümleri bulunur.",
    highlights: [
      "Farklı Kullanıcı Panelleri: Öğrenci ve danışman görünümlerinde topluluk, profil ve etkinlik bilgileri.",
      "Topluluk Yönetimi: Toplulukları kategori ve durum bilgileriyle keşfetme; topluluk bilgilerini ve belgelerini düzenleme.",
      "Etkinlik Akışları: Etkinlikleri arama, durumlarını görüntüleme, katılım bilgilerini ve etkinlik yönetim ekranlarını inceleme.",
      "Üye ve Gider Görünümleri: Profil/güvenlik ayarları, katılınan etkinlikler ve topluluk maliyetleri."
    ],
    architecture: [
      "Backend: ASP.NET Core Web API, RESTful mimari, JWT Authentication ve Microsoft SQL Server.",
      "Frontend: Vue.js ile bileşen tabanlı duyarlı (responsive) kullanıcı arayüzü.",
      "Modüller: Topluluk Yönetimi, Etkinlik Organizasyonu, Duyuru Yönetimi, İstatistikler ve Maliyetler."
    ],
    tags: ["ASP.NET Core", "Vue.js", "REST API", "MSSQL", "JWT Auth", "Full-Stack"],
    coverImage: "images/communitymanagement/image_original.png",
    coverSvg: `
      <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="340" fill="#1e293b"/>
        <rect x="36" y="30" width="528" height="280" rx="14" fill="#f1f5f9"/>
        <rect x="36" y="30" width="125" height="280" rx="14" fill="#1e293b"/>
        <text x="52" y="62" fill="#ffffff" font-family="Inter,sans-serif" font-weight="700" font-size="13">Öğrenci Paneli</text>
        <rect x="46" y="76" width="105" height="24" rx="6" fill="#2563eb"/>
        <text x="58" y="92" fill="#ffffff" font-family="Inter,sans-serif" font-size="11">Dashboard</text>
        <text x="58" y="118" fill="#94a3b8" font-family="Inter,sans-serif" font-size="11">Topluluklar</text>
        <text x="58" y="140" fill="#94a3b8" font-family="Inter,sans-serif" font-size="11">Etkinlikler</text>
        <text x="58" y="162" fill="#94a3b8" font-family="Inter,sans-serif" font-size="11">Maliyetler</text>
        <text x="180" y="64" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="17">Topluluk &amp; Etkinlik Yönetimi</text>
        <rect x="180" y="80" width="115" height="54" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
        <text x="192" y="100" fill="#64748b" font-size="10" font-family="Inter,sans-serif">Üye Topluluklar</text>
        <text x="192" y="122" fill="#0f172a" font-weight="800" font-size="18" font-family="Inter,sans-serif">4</text>
        <rect x="307" y="80" width="115" height="54" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
        <text x="319" y="100" fill="#64748b" font-size="10" font-family="Inter,sans-serif">Aktif Etkinlik</text>
        <text x="319" y="122" fill="#2563eb" font-weight="800" font-size="18" font-family="Inter,sans-serif">12</text>
        <rect x="434" y="80" width="112" height="54" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
        <text x="446" y="100" fill="#64748b" font-size="10" font-family="Inter,sans-serif">Onay Bekleyen</text>
        <text x="446" y="122" fill="#16a34a" font-weight="800" font-size="18" font-family="Inter,sans-serif">3</text>
        <rect x="180" y="150" width="366" height="138" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
        <text x="196" y="175" fill="#0f172a" font-weight="700" font-size="12" font-family="Inter,sans-serif">ELASOFTCULAR · Teknoloji Topluluğu</text>
        <text x="196" y="195" fill="#64748b" font-size="11" font-family="Inter,sans-serif">Danışman: Hüseyin Yılmaz · Durum: Onaylandı</text>
        <rect x="196" y="212" width="105" height="24" rx="6" fill="#dcfce7"/>
        <text x="208" y="228" fill="#15803d" font-weight="700" font-size="10" font-family="Inter,sans-serif">Bölüm Dağılımı</text>
        <rect x="312" y="212" width="115" height="24" rx="6" fill="#2563eb"/>
        <text x="322" y="228" fill="#ffffff" font-weight="700" font-size="10" font-family="Inter,sans-serif">+ Yeni Maliyet Formu</text>
      </svg>
    `,
    screens: [
      { title: "1. Tanıtım Sayfası", caption: "Topluluk yönetimi, etkinlik organizasyonu, duyurular ve raporlamaya giriş ekranı.", imageSrc: "images/communitymanagement/image_original.png" },
      { title: "2. Öğrenci Paneli", caption: "Üye olunan toplulukları, katılınan etkinlikleri ve hızlı işlemleri gösteren öğrenci ana sayfası.", imageSrc: "images/communitymanagement/3.png" },
      { title: "3. Giriş Yap", caption: "E-posta ve parola alanlarıyla kullanıcı giriş ekranı.", imageSrc: "images/communitymanagement/2.png" },
      { title: "4. Etkinlikler", caption: "Etkinlik arama ve durum filtresiyle etkinlik kartlarını görüntüleme.", imageSrc: "images/communitymanagement/4.png" },
      { title: "5. Profil ve Güvenlik Ayarları", caption: "Katılınan etkinlikler, profil bilgileri ve iki faktörlü kimlik doğrulama ayarları.", imageSrc: "images/communitymanagement/6.png" },
      { title: "6. Profil Bilgileri", caption: "Kullanıcı profili, iletişim bilgileri ve profil düzenleme ekranı.", imageSrc: "images/communitymanagement/5.png" },
      { title: "7. Danışman Toplulukları", caption: "Danışmanın sorumlu olduğu toplulukları durum ve kategori bilgileriyle listeleme.", imageSrc: "images/communitymanagement/7.png" },
      { title: "8. Topluluk Düzenleme", caption: "Topluluk adı, kategorisi, açıklaması, danışmanı ve belgesini düzenleme formu.", imageSrc: "images/communitymanagement/8.png" },
      { title: "9. Topluluk Maliyetleri", caption: "Toplam üye ve etkinlik özetinden topluluğun maliyet/gider alanına geçiş.", imageSrc: "images/communitymanagement/9.png" },
      { title: "10. Etkinlik Yönetimi", caption: "Başvurular, üyeler, etkinlikler, duyurular ve maliyetler sekmeleriyle topluluk yönetim ekranı.", imageSrc: "images/communitymanagement/10.png" },
      { title: "11. Kayıt Ol", caption: "Ad, soyad, e-posta, telefon, okul numarası, uyruk ve erişilebilirlik bilgilerini içeren kayıt formu.", imageSrc: "images/communitymanagement/image_original%20(1).png" }
    ]
  },

  {
    id: "application-management",
    category: "fullstack",
    badge: "Full-Stack Web",
    date: "Temmuz 2025",
    role: "Full-Stack Developer (ASP.NET Core & Vue.js)",
    title: "Başvuru Yönetim Sistemi – Multirole Web Platform",
    shortDesc:
      "Clean Architecture ve SOLID prensipleriyle geliştirilen; iş başvuruları, etkinlik kayıtları ve kurum içi talepler için çok rollü başvuru ve değerlendirme platformu.",
    fullOverview:
      "Başvuru Yönetim Sistemi (Application Management System), kurumların ve organizasyonların başvuru toplama, filtreleme, değerlendirme ve onaylama süreçlerini uçtan uca dijitalleştiren modüler bir web uygulamasıdır. Presentation, Application, Domain ve Infrastructure katmanlarıyla Clean Architecture üzerine inşa edilmiştir.",
    highlights: [
      "Clean Architecture & SOLID: Sunum, Uygulama, Alan (Domain) ve Altyapı katmanlarıyla yüksek test edilebilirlik ve bakım kolaylığı.",
      "Rol Bazlı Kontrol Panelleri: Başvuru sahipleri (Applicants), değerlendiriciler (Reviewers) ve yöneticiler (Admins) için özel ekranlar.",
      "Gerçek Zamanlı Durum & Bildirimler: Başvuru aşamalarının anlık takibi, gelişmiş filtreleme ve analitik raporlama.",
      "Docker & Hazır Dağıtım: Ortam bağımsız tutarlı dağıtım için konteynerizasyon desteği."
    ],
    architecture: [
      "Backend: C# (.NET Core), Entity Framework Core, JWT Authentication ve Microsoft SQL Server.",
      "Frontend: Vue.js, TypeScript, HTML5/CSS3 ve merkezi durum yönetimi için Pinia / Vuex.",
      "Entegrasyon: Standartlaştırılmış RESTful API uç noktaları ve Docker desteği."
    ],
    tags: ["ASP.NET Core", "Vue.js", "TypeScript", "Clean Architecture", "MSSQL", "Docker"],
    coverSvg: `
      <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="am1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e1b4b"/>
            <stop offset="100%" stop-color="#0f766e"/>
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="url(#am1)"/>
        <rect x="44" y="36" width="512" height="268" rx="16" fill="#0f172a" stroke="#334155"/>
        <text x="70" y="74" fill="#f8fafc" font-family="Inter,sans-serif" font-weight="800" font-size="18">Clean Architecture Layers</text>
        <rect x="70" y="96" width="460" height="40" rx="8" fill="#1e293b" stroke="#38bdf8"/>
        <text x="88" y="121" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-weight="700" font-size="12">01. Presentation Layer — Vue.js + TypeScript + Pinia</text>
        <rect x="70" y="146" width="460" height="40" rx="8" fill="#1e293b" stroke="#818cf8"/>
        <text x="88" y="171" fill="#a5b4fc" font-family="JetBrains Mono,monospace" font-weight="700" font-size="12">02. Application Layer — DTOs, Validation &amp; Use Cases</text>
        <rect x="70" y="196" width="460" height="40" rx="8" fill="#1e293b" stroke="#34d399"/>
        <text x="88" y="221" fill="#6ee7b7" font-family="JetBrains Mono,monospace" font-weight="700" font-size="12">03. Domain Layer — Core Entities &amp; Business Rules</text>
        <rect x="70" y="246" width="460" height="40" rx="8" fill="#1e293b" stroke="#fbbf24"/>
        <text x="88" y="271" fill="#fde68a" font-family="JetBrains Mono,monospace" font-weight="700" font-size="12">04. Infrastructure — ASP.NET Core, EF Core, MSSQL, JWT</text>
      </svg>
    `,
    screens: [
      {
        title: "1. Çok Rollü Başvuru & Değerlendirme Akışı",
        caption: "Applicant, Reviewer ve Admin rollerine göre özelleşmiş başvuru listeleme ve onay arayüzü.",
        mockupHtml: `
          <div style="background:#0f172a;border:1px solid #334155;padding:18px;border-radius:12px;font-size:0.82rem;">
            <div style="color:#38bdf8;font-weight:700;margin-bottom:8px;">Başvuru Değerlendirme Paneli</div>
            <div style="display:grid;gap:8px;">
              <div style="background:#1e293b;padding:10px;border-radius:8px;display:flex;justify-content:space-between;"><span>#BSV-104 · Full-Stack Developer Başvurusu</span><span style="color:#34d399;">Onaylandı</span></div>
              <div style="background:#1e293b;padding:10px;border-radius:8px;display:flex;justify-content:space-between;"><span>#BSV-105 · Etkinlik Katılım Talebi</span><span style="color:#fbbf24;">İncelemede</span></div>
            </div>
          </div>`
      },
      {
        title: "2. Clean Architecture & SOLID Katman Yapısı",
        caption: "İş mantığını altyapıdan ayıran, kolay test edilebilir ve ölçeklenebilir 4 katmanlı mimari.",
        mockupHtml: `
          <div style="background:#0f172a;border:1px solid #334155;padding:18px;border-radius:12px;font-size:0.8rem;color:#cbd5e1;">
            <strong>Mimari Prensipler:</strong>
            <ul style="margin-top:8px;padding-left:18px;line-height:1.7;">
              <li><strong>Separation of Concerns:</strong> Presentation, Application, Domain, Infrastructure ayrımı</li>
              <li><strong>Testability:</strong> Altyapıdan bağımsız birim ve entegrasyon testleri</li>
              <li><strong>Security:</strong> JWT tabanlı kimlik doğrulama ve rol yetkilendirme</li>
            </ul>
          </div>`
      }
    ]
  },

  {
    id: "fawe-game",
    category: "game",
    badge: "Unity Multiplayer",
    date: "Temmuz 2025 · Bitirme Tezi",
    role: "Game Developer (Unity, C#, Netcode)",
    title: "FAWE – Elemental Multiplayer Combat Game",
    shortDesc:
      "Dört element seçimi, lobi kurma veya kodla katılma ve takım tabanlı boss savaşları içeren çok oyunculu birinci şahıs aksiyon oyunu.",
    fullOverview:
      "FAWE (Fire, Air, Water, Earth), Bilgisayar Mühendisliği bitirme projesi olarak geliştirilen çok oyunculu birinci şahıs aksiyon oyunudur. Oyuncular ana menüden lobi oluşturabilir veya mevcut odaya katılabilir; lobide elementlerini seçip hazır durumlarını belirttikten sonra takım arkadaşlarıyla düşmanlara ve Golem boss'una karşı savaşır.",
    highlights: [
      "Lobi Akışı: Oda oluşturma veya katılma, oda kodunu paylaşma ve oyuncuların hazır durumlarını takip etme.",
      "Element Seçimi: Ateş, Su, Hava ve Toprak elementlerinden birini lobi ekranından seçme.",
      "Takım HUD'ı: Oyuncu ve takım arkadaşlarının sağlık durumlarını, seçili elementi, süreyi ve düşman sayacını maç içinde görüntüleme.",
      "Savaş ve Yetenekler: Birincil saldırı ile Q, E ve X tuşlarına bağlı yetenekleri kullanma; düşman ve Golem boss karşılaşmaları."
    ],
    architecture: [
      "Ağ Katmanı: ServerRPC / ClientRPC çağrıları, NetworkVariables ile senkronize can/durum takibi ve Host/Client lobi sistemi.",
      "Oyun Mimarisi: Bileşen tabanlı tasarım, ScriptableObjects veri yapısı ve servis odaklı ağ yönetimi.",
      "Arayüz (UI/UX): Ana menü, Host/Join lobi ekranı, Ready/UnReady sistemi ve maç içi yetenek/can göstergeleri."
    ],
    tags: ["Unity", "C#", "Netcode for GameObjects", "Multiplayer", "Unity Relay", "Game AI"],
    coverImage: "images/fawe/456486969-9d8a08bc-fa5f-4d48-957c-e3d0ed2b631a.png",
    screens: [
      {
        title: "1. Ana Menü ve Çok Oyunculu Seçenekler",
        caption: "Oyuncu adıyla lobi oluşturma, mevcut lobiye katılma, ayarları açma ve oyundan çıkma seçenekleri.",
        imageSrc: "images/fawe/456486969-9d8a08bc-fa5f-4d48-957c-e3d0ed2b631a.png"
      },
      {
        title: "2. Lobi Odası ve Element Seçimi",
        caption: "Lobi adı ve kodunun görüntülendiği; oyuncuların Fire, Water, Air veya Earth elementlerini seçebildiği oda ekranı.",
        imageSrc: "images/fawe/456486866-a97045f2-67a4-4d51-a4e7-1bd8349e6cc6.png"
      },
      {
        title: "3. Lobi Oyuncu Durumları",
        caption: "Lobideki oyuncuların isimlerini, seçtikleri elementleri ve Ready durumlarını görüntüleme.",
        imageSrc: "images/fawe/456487180-b5b5c172-3af8-4d70-86a6-775ad1ab8e28.png"
      },
      {
        title: "4. Hazır Durumunu Değiştirme",
        caption: "UnReady kontrolüyle oyuncunun hazır durumunu değiştirdiği ve takım durumunun güncellendiği lobi görünümü.",
        imageSrc: "images/fawe/456487483-8215a8db-57ee-45b8-9f8a-85b82ed8a166.png"
      },
      {
        title: "5. Takım Hazır Durumu",
        caption: "Lobi üyelerinin seçili elementleri ve farklı hazır durumlarının birlikte gösterimi.",
        imageSrc: "images/fawe/456487489-4d3d7c67-8d00-4dd8-9657-3ac8c111e736.png"
      },
      {
        title: "6. Maç İçi Takım HUD'ı",
        caption: "Takım oyuncularının sağlık çubukları, element bilgileri, yetenek tuşları ve görev/düşman sayacını gösteren arayüz.",
        imageSrc: "images/fawe/456487686-9599b53d-6d0f-4a4e-8526-9d0b5561b0f0.png"
      },
      {
        title: "7. Savaş ve Yetenek Kullanımı",
        caption: "Oyuncunun düşmanlarla çatıştığı sırada takım ve yetenek bilgilerinin ekranda tutulması.",
        imageSrc: "images/fawe/456487875-c7e052f2-4ef4-4a94-a84b-5858b3157920.png"
      },
      {
        title: "8. Boss Karşılaşması",
        caption: "Golem benzeri büyük düşmanla karşılaşma ve takım sağlık durumlarının takibi.",
        imageSrc: "images/fawe/456488092-c05ed265-85b5-44ef-bd6a-550ec751f832.png"
      },
      {
        title: "9. Golem Boss Sağlık Çubuğu",
        caption: "Golem boss'un sağlık çubuğunun ve takımın düşman ilerleme sayacının gösterildiği savaş ekranı.",
        imageSrc: "images/fawe/456488252-44ff7e94-2887-4d8f-a891-178d44b9a939.png"
      }
    ]
  },

  {
    id: "sails-out",
    category: "game",
    badge: "GIST 2024 Showcase",
    date: "2024 · GIST Sergisi",
    role: "Game Developer & Presenter (Unity, C#)",
    title: "Sails Out – Naval Strategy & Simulation Game",
    shortDesc:
      "GIST (Gaming Istanbul) etkinliğinde sergilenen; gerçek zamanlı deniz savaşları, gemi yükseltme sistemleri ve stratejik planlama içeren aksiyon-strateji RPG oyunu.",
    fullOverview:
      "Sails Out, Unity ve C# kullanılarak geliştirilen; gerçek zamanlı deniz muharebeleri, gemi geliştirme/yükseltme mekanikleri ve taktiksel rota/filo yönetimini bir araya getiren bir aksiyon-strateji ve simülasyon oyunudur. Oyun, GIST (Gaming Istanbul) fuarında geliştirici ve sunucu olarak sergilenmiş; sektör profesyonelleri ve oyunculardan doğrudan geri bildirimler toplanmıştır.",
    highlights: [
      "GIST (Gaming Istanbul) Fuar Sunumu: Sektör profesyonelleri ve oyunculara canlı demo sunumu ve kullanıcı deneyimi testleri.",
      "Deniz Savaşı & Simülasyon Mekaniği: Rüzgâr/manevra dinamiği, topçu atış hesaplamaları ve gerçek zamanlı çatışma sistemi.",
      "Gemi Yükseltme (Upgrade) Ağacı: Gövde dayanıklılığı, hız, silah kapasitesi ve mürettebat geliştirme sistemleri.",
      "Stratejik Kullanıcı Arayüzü (UI/UX): Savaş sırasında hızlı karar almayı destekleyen duyarlı HUD ve filo yönetim ekranları."
    ],
    architecture: [
      "Oyun Motoru: Unity 3D ve C# ile modüler, nesne yönelimli (OOP) oyun sistemleri mimarisi.",
      "Sistem Tasarımı: Gemi istatistikleri, yükseltme ekonomisi ve savaş yapay zekâsı.",
      "Canlı Demo: GitHub Pages üzerinde yayınlanan WebGL / proje vitrin sayfası."
    ],
    tags: ["Unity", "C#", "Naval Strategy", "Game UI/UX", "Simulation", "GIST 2024"],
    liveUrl: "https://vgorgen.github.io/Rainfall_Studios/",
    coverImage: "images/sailsout/SAILS%20OUT.png",
    coverSvg: `
      <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0c4a6e"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="url(#sea)"/>
        <path d="M0,220 Q150,195 300,220 T600,210 L600,340 L0,340 Z" fill="#075985"/>
        <path d="M0,255 Q150,235 300,255 T600,245 L600,340 L0,340 Z" fill="#0369a1"/>
        <!-- Gemi Silüeti -->
        <polygon points="210,215 390,215 360,245 240,245" fill="#78350f"/>
        <rect x="296" y="105" width="7" height="110" fill="#451a03"/>
        <polygon points="303,115 375,165 303,195" fill="#fef3c7"/>
        <polygon points="293,125 235,170 293,195" fill="#fde68a"/>
        <rect x="36" y="32" width="158" height="30" rx="15" fill="rgba(15,23,42,0.75)"/>
        <text x="52" y="51" fill="#fbbf24" font-family="Inter,sans-serif" font-weight="700" font-size="11">GIST 2024 SHOWCASE</text>
        <text x="36" y="305" fill="#e0f2fe" font-family="Inter,sans-serif" font-weight="800" font-size="18">SAILS OUT · Naval Strategy RPG</text>
      </svg>
    `,
    screens: [
      {
        title: "1. Deniz Savaşı & Taktiksel Manevra Sistemi",
        caption: "Gerçek zamanlı gemi çatışmaları, menzil ve manevra odaklı oynanış.",
        mockupHtml: `
          <div style="background:linear-gradient(135deg,#0c4a6e,#0369a1);padding:20px;border-radius:12px;color:#fff;font-size:0.84rem;">
            <div style="font-weight:800;font-size:1.05rem;margin-bottom:6px;">Sails Out — Naval Combat &amp; Strategy</div>
            <p style="color:#e0f2fe;margin-bottom:12px;">Gemi yükseltmeleri, mürettebat yönetimi ve gerçek zamanlı topçu savaşlarıyla açık deniz stratejisi.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span style="background:rgba(15,23,42,0.55);padding:5px 10px;border-radius:6px;">Ship Upgrades</span>
              <span style="background:rgba(15,23,42,0.55);padding:5px 10px;border-radius:6px;">Real-Time Combat</span>
              <span style="background:rgba(15,23,42,0.55);padding:5px 10px;border-radius:6px;">GIST Istanbul Demo</span>
            </div>
          </div>`
      }
    ]
  }
];

// 2. PROJE KARTLARINI RENDER ETME & FİLTRELEME
const projectsGrid = document.getElementById("projects-grid");
const homeView = document.getElementById("home-view");
const detailView = document.getElementById("project-detail-view");
const detailContent = document.getElementById("project-detail-content");

function renderProjectCards(filter = "all") {
  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" onclick="handleProjectCardClick('${project.id}')">
        <div class="project-thumb">
          <span class="thumb-badge">${project.badge}</span>
          ${
            project.coverImage
              ? `<img class="project-cover${project.id === "sails-out" ? " sails-out-cover" : ""}" src="${project.coverImage}" alt="${project.title} kapak görseli" loading="lazy">`
              : project.coverSvg
          }
        </div>
        <div class="project-body">
          <div class="project-role">${project.role}</div>
          <h3>${project.title}</h3>
          <p>${project.shortDesc}</p>
          <div class="tag-row">
            ${project.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="card-cta-line">
            <span>${project.liveUrl ? "Projeyi Ziyaret Et ↗" : "Proje Sunumunu &amp; Ekranları İncele"}</span>
            <span>→</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function handleProjectCardClick(projectId) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;

  if (project.liveUrl) {
    window.location.assign(project.liveUrl);
    return;
  }

  openProjectView(projectId);
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjectCards(btn.dataset.filter);
  });
});

// 3. PROJE DETAY / SUNUM SAYFASI AÇMA & KAPAMA
function openProjectView(projectId) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  if (index === -1) return;

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  document.getElementById("prev-project-btn").onclick = () => openProjectView(prevProject.id);
  document.getElementById("next-project-btn").onclick = () => openProjectView(nextProject.id);

  detailContent.innerHTML = `
    <div class="presentation-hero">
      <div class="presentation-meta">
        <span class="year-badge">${project.badge}</span>
        <span class="role-type">${project.date}</span>
        <span class="role-type">· ${project.role}</span>
      </div>
      <h1>${project.title}</h1>
      <p class="presentation-summary">${project.fullOverview}</p>
      <div class="tag-row" style="margin-bottom:${project.liveUrl ? "20px" : "0"};">
        ${project.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
      ${
        project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">Canlı Proje Sayfasını Aç ↗</a>`
          : ""
      }
    </div>

    <div class="presentation-grid">
      <div class="pres-card">
        <h3>Öne Çıkan Özellikler &amp; İşlevsellik</h3>
        <ul class="pres-list">
          ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="pres-card">
        <h3>Teknik Mimari &amp; Uygulama Detayları</h3>
        <ul class="pres-list">
          ${project.architecture.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="gallery-section">
      <h2>Uygulama Ekranları &amp; Sunum Görselleri</h2>
      <p>Detaylı incelemek için herhangi bir ekran kartına tıklayarak büyütebilirsiniz.</p>
      <div class="screens-grid">
        ${project.screens
          .map(
            (scr, i) => `
          <div class="screen-card" onclick="openLightbox('${project.id}', ${i})">
            <div class="screen-preview-box">
              ${
                scr.imageSrc
                  ? `<img src="${scr.imageSrc}" alt="${scr.title}" loading="lazy">`
                  : scr.mockupHtml
              }
            </div>
            <div class="screen-caption">
              <h4>${scr.title}</h4>
              <p>${scr.caption}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  homeView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", `#project-${project.id}`);
}

function closeProjectView() {
  detailView.classList.add("hidden");
  homeView.classList.remove("hidden");
  history.replaceState(null, "", "#home");
}

// 4. LIGHTBOX (TAM EKRAN SUNUM BÜYÜTECİ)
function openLightbox(projectId, screenIndex) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;
  const screen = project.screens[screenIndex];

  document.getElementById("lightbox-body").innerHTML = screen.imageSrc
    ? `<img src="${screen.imageSrc}" alt="${screen.title}">`
    : screen.mockupHtml;
  document.getElementById("lightbox-caption").textContent = `${screen.title} — ${screen.caption}`;
  document.getElementById("lightbox").classList.remove("hidden");
}

function closeLightbox(e) {
  if (e.target.id === "lightbox") forceCloseLightbox();
}

function forceCloseLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    forceCloseLightbox();
  }
});

// 5. İNTERAKTİF PARÇACIK & AĞ ARKA PLAN EFEKTİ
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
const mouse = { x: null, y: null, radius: 140 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
resizeCanvas();

function initParticles() {
  const count = Math.min(75, Math.floor((canvas.width * canvas.height) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    size: Math.random() * 2 + 1
  }));
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 125) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.14 * (1 - dist / 125)})`;
        ctx.lineWidth = 0.8;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < mouse.radius) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(129, 140, 248, ${0.32 * (1 - mdist / mouse.radius)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateCanvas);
}

initParticles();
animateCanvas();
renderProjectCards();

// URL hash ile doğrudan proje açma desteği (#project-cargotrack vb.)
if (window.location.hash.startsWith("#project-")) {
  const targetId = window.location.hash.replace("#project-", "");
  openProjectView(targetId);
}