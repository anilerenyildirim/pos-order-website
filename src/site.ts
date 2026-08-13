/**
 * TEK DOĞRU KAYNAK (single source of truth)
 * Sitedeki her metin, bağlantı ve içerik burada durur. Bileşenlerde hard-coded kopya yok.
 *
 * DÜRÜSTLÜK KURALI: Ürün henüz canlı değil. Müşteri sayısı, yorum, referans, sertifika,
 * ödül veya istatistik YAZILMAZ. Doğrulanmamış her alan `// TEYİT:` ile işaretlidir.
 */

export const site = {
  /* ---------------------------------------------------------------- marka */
  brand: {
    name: 'ORDER POS',
    wordmarkLead: 'ORDER',
    wordmarkTail: 'POS',
    family: 'ORDER ailesi',
    domain: 'pos.cabukrandevu.com',
    url: 'https://pos.cabukrandevu.com',
    // ONAY: Türkiye Cumhuriyeti bayrağı kırmızısı (#E30A17) — kullanıcı 2026-08-13'te onayladı.
    // TEYİT: cabukrandevu.com üzerindeki ORDER marka kırmızısı farklıysa tek yerden (global.css
    // içindeki --color-brand-red) güncellenir; site genelinde tek token kullanılıyor.
    red: '#E30A17',
  },

  /* ------------------------------------------------------------------ seo */
  seo: {
    title: 'ORDER POS — Restoran, kafe ve barlar için sipariş ve kasa sistemi',
    description:
      'Adisyon, mutfak ekranı, kasa ve QR sipariş tek sistemde. Restoran, kafe ve barlar için ORDER POS. Erken erişim ve demo için iletişime geçin.',
    lang: 'tr',
    locale: 'tr_TR',
    ogImageAlt: 'ORDER POS — siparişten ödemeye restoran otomasyonu',
    // Kapak görseli `scripts/make-og.mjs` ile üretilir (pnpm og). Uydurma ekran görüntüsü değil,
    // sadece kelime-markası + başlık. TEYİT: Gerçek ürün görseli gelince kapak yenilenebilir.
    ogImage: '/og.png',
  },

  /* ------------------------------------------------------------------ nav */
  nav: {
    links: [
      { label: 'Özellikler', href: '#ozellikler' },
      { label: 'Nasıl Çalışır', href: '#nasil-calisir' },
      { label: 'İletişim', href: '#iletisim' },
    ],
    cta: { label: 'Demo İste', href: '#iletisim' },
    menuOpenLabel: 'Menüyü aç',
    menuCloseLabel: 'Menüyü kapat',
  },

  /* ----------------------------------------------------------------- hero */
  hero: {
    // Ürün canlı değil; durum açıkça yazılıyor.
    status: 'Geliştirme aşamasında · erken erişim başvuruları açık',
    title: 'Sipariş masada başlar, ödeme kasada biter.',
    titleAccent: 'Arasını ORDER POS bağlar.',
    lead:
      'Adisyon, mutfak ekranı, kasa ve QR sipariş; birbirinden kopuk uygulamalar değil, tek sistem. Restoran, kafe ve barlar için tasarlanıyor.',
    primaryCta: { label: 'Demo İste', href: '#iletisim' },
    secondaryCta: { label: 'Özellikleri Gör', href: '#ozellikler' },
    // İmza görsel: çizilen örnek adisyon. Ürün ekran görüntüsü DEĞİLDİR, öyle de sunulmaz.
    // TEYİT: Gerçek arayüz ekran görselleri hazır olunca bu alanın yanına/yerine eklenecek.
    ticket: {
      caption: 'Örnek adisyon görünümü',
      note: 'Temsilîdir — ürün ekran görüntüsü değildir.',
      header: 'ORDER POS',
      table: 'MASA 12',
      meta: 'GARSON: A.K.',
      lines: [
        { qty: '2', name: 'Adana Kebap', total: '640,00' },
        { qty: '1', name: 'Çoban Salata', total: '120,00' },
        { qty: '3', name: 'Ayran', total: '135,00' },
        { qty: '1', name: 'Künefe', total: '180,00' },
      ],
      totalLabel: 'TOPLAM',
      totalValue: '1.075,00 ₺',
      stateLabel: 'DURUM',
      stateValue: 'MUTFAKTA',
    },
  },

  /* ------------------------------------------------------------ özellikler */
  features: {
    id: 'ozellikler',
    eyebrow: 'Özellikler',
    title: 'Bir restoranın çalışması için gereken her şey',
    lead: 'Tek veri tabanı, tek akış. Bir yerde değişen sipariş, her ekranda aynı anda değişir.',
    items: [
      {
        icon: 'ticket',
        title: 'Adisyon & Garson',
        body: 'Garson masadan sipariş alır, adisyon anında açılır. Masa birleştirme, ikram ve ürün notu desteklenir.',
      },
      {
        icon: 'kitchen',
        title: 'Mutfak Ekranı (KDS)',
        body: 'Sipariş mutfağa saniyeler içinde düşer. Hazırlanan ürün ekrandan işaretlenir, servis bilgisi masaya döner.',
      },
      {
        icon: 'cash',
        title: 'Kasa & Ödeme',
        body: 'Nakit ve kart, tek hesap ya da bölünmüş ödeme. Para üstü hesabı ve gün sonu kasa dökümü.',
      },
      {
        icon: 'receipt',
        title: 'Yeni Nesil ÖKC Entegrasyonu',
        // ÖKC dili kasıtlı: "tasarlandı / çalışacak". Sertifikalı veya canlı iddiası YOK.
        // TEYİT: Token/Beko entegratör başvuru süreci sürüyor; süreç ilerledikçe bu metin güncellenecek.
        body: 'Yeni nesil ödeme kaydedici cihazlarla entegre çalışacak şekilde tasarlandı; mali fiş kasadan kesilsin diye. Entegratör başvuru süreci sürüyor.',
      },
      {
        icon: 'qr',
        title: 'QR Masa Siparişi',
        body: 'Müşteri masadaki QR kodu okutur, menüyü görür ve siparişini kendi verir. Sipariş aynı adisyona düşer.',
      },
      {
        icon: 'chart',
        title: 'Raporlama & Çok Şube',
        body: 'Ciro, ürün ve saat kırılımı raporları. Birden fazla şube tek hesaptan izlenecek şekilde kurgulanıyor.',
      },
    ],
  },

  /* --------------------------------------------------------- nasıl çalışır */
  howItWorks: {
    id: 'nasil-calisir',
    eyebrow: 'Nasıl Çalışır',
    title: 'Bir adisyonun hayatı: dört durak',
    lead: 'Sistem, siparişi masadan ödemeye kadar tek kayıt üzerinden taşır. Her durakta durumu değişir.',
    steps: [
      {
        state: 'SİPARİŞ ALINDI',
        title: 'Sipariş',
        body: 'Garson masadan ya da müşteri QR ile sipariş girer. Adisyon açılır, ürünler kaydedilir.',
      },
      {
        state: 'HAZIRLANIYOR',
        title: 'Mutfak',
        body: 'Sipariş mutfak ekranına düşer. Mutfak ne yapacağını görür, hazırlananı işaretler.',
      },
      {
        state: 'SERVİS EDİLDİ',
        title: 'Servis',
        body: 'Hazır ürün servise geçer, masaya gider. Adisyon güncel kalır, hiçbir ürün unutulmaz.',
      },
      {
        state: 'ÖDENDİ',
        title: 'Ödeme',
        body: 'Hesap kasada kapanır. Nakit veya kart, tam ya da bölünmüş ödeme; ardından mali fiş.',
      },
    ],
  },

  /* ------------------------------------------------------------- sektörler */
  industries: {
    eyebrow: 'Kimler için',
    title: 'Masası olan her işletme için',
    items: ['Restoran', 'Kafe', 'Bar', 'Pastane', 'Fast food', 'Ocakbaşı', 'Otel restoranı'],
  },

  /* ------------------------------------------------------------- cta bandı */
  cta: {
    title: 'Erken erişime katılın.',
    body: 'Ürün geliştirme aşamasında. İhtiyaçlarınızı dinliyor, sistemi kullanacak işletmelerle birlikte kurguluyoruz. Demo için bize yazın.',
    button: { label: 'Demo İste', href: '#iletisim' },
  },

  /* -------------------------------------------------------------- iletişim */
  contact: {
    id: 'iletisim',
    eyebrow: 'İletişim',
    title: 'Sorularınız mı var? Bize Ulaşın.',
    lead: 'Demo, erken erişim ve entegrasyon soruları için doğrudan ulaşın. Genelde aynı gün dönüş yapıyoruz.',
    // ONAY: Kullanıcı 2026-08-13'te bu iletişim bilgilerini verdi ve yayınlanmasını onayladı.
    // TEYİT: Kurumsal bir adres (ör. info@cabukrandevu.com) açıldığında buradan güncellenmesi önerilir —
    // B2B başvurularda kurumsal alan adı, gmail adresine göre daha güvenilir okunur.
    email: {
      label: 'E-posta',
      value: 'cabukrandevu@gmail.com',
      href: 'mailto:cabukrandevu@gmail.com?subject=ORDER%20POS%20demo%20talebi',
    },
    phone: {
      label: 'Telefon',
      value: '+90 543 817 22 35',
      href: 'tel:+905438172235',
    },
    responseNote: 'Statik site: iletişim formu yok, mesajınız doğrudan e-posta ile ulaşır.',
  },

  /* ---------------------------------------------------------------- footer */
  footer: {
    familyNote:
      'ORDER POS, ORDER ailesinin bir ürünüdür. Randevu ile çalışan işletmeler için kardeş ürünümüz Çabuk Randevu\'ya göz atın.',
    siblingLink: { label: 'cabukrandevu.com', href: 'https://cabukrandevu.com' },
    legalLink: { label: 'Gizlilik & KVKK', href: '/gizlilik/' },
    copyright: `© ${new Date().getFullYear()} ORDER POS. Tüm hakları saklıdır.`,
  },

  /* -------------------------------------------------------- gizlilik / kvkk */
  // TEYİT: Aşağıdaki metin İSKELETTİR. Hukuki metin uydurulmadı; gerçek içerik
  // (veri sorumlusu unvanı, adres, işleme amaçları, saklama süreleri) kullanıcı tarafından
  // onaylanıp yazılacak. Sayfa `noindex` ve sitemap dışında.
  privacy: {
    title: 'Gizlilik ve KVKK Aydınlatma Metni',
    updatedLabel: 'Son güncelleme',
    updated: 'Taslak — yayına hazır değil',
    intro:
      'Bu sayfa, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki aydınlatma metni için hazırlanmış iskelettir. İçerik hukuki onaydan geçmeden yayına alınmamalıdır.',
    draftWarning:
      'TASLAK: Aşağıdaki başlıklar doldurulmayı bekliyor. Bu sayfada bağlayıcı hiçbir beyan yer almamaktadır.',
    sections: [
      {
        heading: 'Veri sorumlusu',
        body: 'TEYİT: Veri sorumlusunun tam unvanı, vergi dairesi/numarası, adresi ve tebligata elverişli elektronik adresi buraya yazılacak.',
      },
      {
        heading: 'İşlenen kişisel veriler',
        body: 'TEYİT: Bu site üzerinden hangi verilerin toplandığı yazılacak. Sitede iletişim formu bulunmuyor; ziyaretçi verisi yalnızca barındırma altyapısının teknik kayıtları kapsamında oluşabilir.',
      },
      {
        heading: 'İşleme amaçları ve hukuki sebep',
        body: 'TEYİT: Demo talebi, ürün tanıtımı ve iletişim taleplerinin karşılanması amaçları ile bunların KVKK m.5 kapsamındaki hukuki sebepleri yazılacak.',
      },
      {
        heading: 'Aktarım',
        body: 'TEYİT: Verilerin yurt içinde/yurt dışında aktarılıp aktarılmadığı, barındırma sağlayıcısı ve varsa diğer alıcı grupları yazılacak.',
      },
      {
        heading: 'Saklama süresi',
        body: 'TEYİT: İlgili mevzuatta öngörülen veya işleme amacının gerektirdiği saklama süreleri yazılacak.',
      },
      {
        heading: 'İlgili kişinin hakları',
        body: 'TEYİT: KVKK m.11 kapsamındaki haklar ve bu hakların hangi kanaldan kullanılacağı yazılacak.',
      },
      {
        heading: 'Çerezler',
        body: 'TEYİT: Site statik yayınlanır ve pazarlama çerezi kullanmaz. Barındırma sağlayıcısının zorunlu teknik çerezleri varsa burada listelenecek.',
      },
    ],
    backLink: { label: 'Ana sayfaya dön', href: '/' },
  },
} as const;

export type Site = typeof site;
