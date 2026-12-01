/* =========================================================
   SİTE GENELİ AYARLAR
   Telefon, adres, sosyal medya, rakamlar ve menüdeki program listesi
   yalnızca bu dosyadan değiştirilir; tüm sayfalara kendiliğinden yansır.
   Boş bırakılan alanlar sitede turuncu kesikli "yer tutucu" olarak görünür.
   ========================================================= */
(function () {
  'use strict';

  var SITE = window.SITE = {
    ad: 'Çağdaş Çizgi Eğitim Kurumları',
    kurum: 'Çağdaş Çizgi Eğitim Kurumları',

    // İletişim bilgileri (telefon ve adres: Google işletme kaydından, 19 Kasım 2026)
    telefon: '0532 264 37 31',          // Sitede görünen yazı
    telefonHref: '+905322643731',       // Arama bağlantısı
    whatsapp: '905322643731',           // Ülke koduyla, yalnızca rakam
    whatsappYazi: '+90 532 264 37 31',  // Sitede görünen WhatsApp numarası
    adres: 'Mevlana, 869/1. Sk. No: 62, 34200 Gaziosmanpaşa / İstanbul',
    // Harita adresten üretildi; iğnenin yeri 20 Kasım 2026'da doğrulandı
    harita: 'https://maps.google.com/maps?q=' + encodeURIComponent('Çağdaş Çizgi Eğitim Kurumları, Mevlana, 869/1. Sk. No:62, 34200 Gaziosmanpaşa/İstanbul') + '&z=16&output=embed',
    eposta: '',         // Şimdilik yok. Boşken sitede hiç görünmez; yazılınca footer ve İletişim'de kendiliğinden çıkar (ör. 'bilgi@alanadi.com')
    saatler: '09:00 – 19:00',   // Günler belirtilmedi; gerekirse ör. 'Pazartesi–Cumartesi 09:00 – 19:00' yapın

    // Ana sayfadaki kampanya şeridi. Şu an kapalı (kampanya: null).
    // Açmak için örnek: kampanya: { etiket: 'Kasım Fırsatı', vurgu: '%50', devam: '’ye varan indirim',
    //   sonGun: 'Son gün: 30 Kasım', hediye: '…', bitis: '2026-11-30' }  ("bitis" tarihinden sonra kendiliğinden gizlenir)
    kampanya: null,

    sosyal: {
      instagram: 'https://www.instagram.com/cagdascizgiegitimkurumlari/',
      facebook: 'https://www.facebook.com/cagdascizgiegitimkurumlari/',
      youtube: ''       // Yok
    },

    // EKSİK: Formların gönderileceği adres (ör. Formspree bağlantısı).
    // Boşken formlar yalnızca doğrulama yapar, hiçbir yere veri göndermez.
    formAdresi: '',

    // EKSİK: Bu rakamlar GERÇEK DEĞİL; kurumdan bilgi gelene kadar konmuş tahminî değerlerdir.
    // Yayından önce gerçek rakamlarla değiştirin. deger boş bırakılırsa yer tutucu görünür.
    rakamlar: [
      { deger: 1200, onek: '', sonek: '+', etiket: 'Mezun Öğrenci' },
      { deger: 96, onek: '%', sonek: '', etiket: 'Öğrenci Memnuniyeti' },
      { deger: 10, onek: '', sonek: '', etiket: 'Derslik' },
      { deger: 15, onek: '', sonek: '+', etiket: 'Uzman Öğretmen' }
    ],

    // Açılır menü, footer ve formlardaki program listesi (EKSİK: taslak — gerçek programlara göre düzenleyin)
    gruplar: [
      { ad: 'Ortaokul', programlar: [
        { ad: 'Ortaokul Takviye', sayfa: 'egitim-ortaokul-takviye.html' },
        { ad: 'LGS Hazırlık', sayfa: 'egitim-lgs-hazirlik.html' }
      ] },
      { ad: 'Lise', programlar: [
        { ad: 'Lise Takviye', sayfa: 'egitim-lise-takviye.html' },
        { ad: 'YKS Hazırlık (TYT-AYT)', sayfa: 'egitim-yks-hazirlik.html' }
      ] },
      { ad: 'Özel Programlar', programlar: [
        { ad: 'Deneme Kulübü', sayfa: 'egitim-deneme-kulubu.html' },
        { ad: 'Birebir Özel Ders', sayfa: 'egitim-birebir-ozel-ders.html' }
      ] }
    ]
  };

  SITE.programlar = [].concat.apply([], SITE.gruplar.map(function (g) { return g.programlar; }));

  var ETIKET = {
    telefon: 'Telefon numarası',
    whatsappYazi: 'WhatsApp numarası',
    eposta: 'E-posta adresi',
    adres: 'Açık adres (mahalle, cadde, no, ilçe / il)',
    saatler: 'Çalışma saatleri'
  };

  /* [data-site="telefon"] gibi alanları doldurur; [data-site-href] bağlantıları kurar */
  SITE.doldur = function (root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll('[data-site]'), function (el) {
      var k = el.getAttribute('data-site');
      el.textContent = SITE[k] || ETIKET[k] || '';
      el.classList.toggle('ph', !SITE[k]);
      // E-posta boşken yer tutucu göstermek yerine satırı tamamen gizle
      if (k === 'eposta' && !SITE[k]) { var kutu = el.closest('.info, p'); if (kutu) kutu.style.display = 'none'; }
    });
    [].forEach.call(root.querySelectorAll('[data-site-href]'), function (el) {
      var k = el.getAttribute('data-site-href');
      var href = 'iletisim.html';
      if (k === 'telefon' && SITE.telefonHref) href = 'tel:' + SITE.telefonHref;
      if (k === 'eposta' && SITE.eposta) href = 'mailto:' + SITE.eposta;
      if (k === 'whatsapp' && SITE.whatsapp) { href = 'https://wa.me/' + SITE.whatsapp; el.target = '_blank'; el.rel = 'noopener'; }
      el.setAttribute('href', href);
    });
  };

  function ico(id, cls) { return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }

  function sosyalHTML() {
    return ['instagram', 'facebook', 'youtube'].filter(function (k) { return SITE.sosyal[k]; }).map(function (k) {
      return '<a href="' + SITE.sosyal[k] + '" target="_blank" rel="noopener" aria-label="' + k.charAt(0).toUpperCase() + k.slice(1) + '">' + ico(k) + '</a>';
    }).join('');
  }

  var LOGO =
    '<img src="assets/img/logo.png" alt="" width="52" height="52" onerror="this.remove()">' +
    '<span class="logo__text"><b>ÇAĞDAŞ <i>ÇİZGİ</i></b><small>Eğitim Kurumları</small></span>';

  var SPRITE =
    '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">' +
    '<symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>' +
    '<symbol id="i-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></symbol>' +
    '<symbol id="i-facebook" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></symbol>' +
    '<symbol id="i-youtube" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.6v12.8a1 1 0 0 0 1.52.86l10.4-6.4a1 1 0 0 0 0-1.72L9.52 4.74A1 1 0 0 0 8 5.6z"/></symbol>' +
    '<symbol id="i-star" viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="4"/><path d="M3 20a7 7 0 0 1 12.500-4.300M16 17l2 2 4-4"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></symbol>' +
    '<symbol id="i-target" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></symbol>' +
    '<symbol id="i-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h6v16H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-6v16h6a2 2 0 0 1 2 2z"/></symbol>' +
    '<symbol id="i-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol>' +
    '<symbol id="i-gift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="4"/><path d="M5 13v8h14v-8M12 9v12M12 9c-1.500-4-6-4-5-1 .5 1.500 3 1 5 1zm0 0c1.500-4 6-4 5-1-.5 1.500-3 1-5 1z"/></symbol>' +
    '<symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/></symbol>' +
    '<symbol id="i-whatsapp" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.8-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300a.5.5 0 0 0 0-.4c-.1-.1-.6-1.400-.8-1.900s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.7 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .2-1.200c-.1-.1-.3-.2-.5-.3z"/></symbol>' +
    '</svg>';

  /* Açılır menüdeki tanıtım kartının çizimi */
  var KART_CIZIM =
    '<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect width="320" height="130" fill="#160958"/>' +
    '<g stroke="#f04f23" stroke-width="3" stroke-linecap="round"><path d="M58 30l-12-8M50 52H36M240 26l10-10M262 44h14M250 96l12 8"/></g>' +
    '<g transform="rotate(-8 150 70)"><rect x="104" y="18" width="92" height="118" rx="8" fill="#fff"/><rect x="132" y="10" width="36" height="16" rx="5" fill="#f04f23"/>' +
    '<g stroke="#160958" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="m118 46 5 5 8-9M118 68l5 5 8-9M118 90l5 5 8-9"/></g>' +
    '<g stroke="#c9d1e6" stroke-width="4" stroke-linecap="round"><path d="M142 47h38M142 69h38M142 91h28"/></g></g>' +
    '<circle cx="214" cy="88" r="30" fill="#fff"/><circle cx="214" cy="88" r="30" fill="none" stroke="#f04f23" stroke-width="7" stroke-dasharray="118 189" transform="rotate(-90 214 88)"/>' +
    '<path d="M214 72v16l10 6" stroke="#160958" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="208" y="50" width="12" height="7" rx="2" fill="#160958"/>' +
    '</svg>';

  var sayfa = document.body.getAttribute('data-page') || '';
  function aktif(ad) { return sayfa === ad ? ' is-active" aria-current="page' : ''; }

  var megaHTML = SITE.gruplar.map(function (g) {
    return '<div class="mega__col"><h4>' + g.ad + '</h4>' + g.programlar.map(function (p) {
      return '<a href="' + p.sayfa + '">' + p.ad + '</a>';
    }).join('') + '</div>';
  }).join('');

  var header =
    SPRITE +
    '<a class="skip" href="#icerik">İçeriğe geç</a>' +
    '<div class="site-head" id="siteHead">' +
      '<div class="topbar"><div class="container topbar__in">' +
        '<span class="topbar__item">' + ico('clock') + '<span data-site="saatler"></span></span>' +
        '<span class="topbar__right">' +
          '<a class="topbar__item" data-site-href="telefon">' + ico('phone') + '<span data-site="telefon"></span></a>' +
          '<span class="topbar__social">' + sosyalHTML() + '</span>' +
        '</span>' +
      '</div></div>' +
      '<header class="header"><div class="container header__in">' +
        '<a class="logo" href="index.html" aria-label="' + SITE.ad + ' — ana sayfa">' + LOGO + '</a>' +
        '<nav class="nav" id="nav" aria-label="Ana menü">' +
          '<button class="nav__close" type="button" aria-label="Menüyü kapat">' + ico('close') + '</button>' +
          '<a class="nav__link' + aktif('anasayfa') + '" href="index.html">Ana Sayfa</a>' +
          '<a class="nav__link' + aktif('hakkimizda') + '" href="hakkimizda.html">Hakkımızda</a>' +
          '<div class="has-mega">' +
            '<a class="nav__link' + aktif('egitimler') + '" href="egitimler.html" aria-haspopup="true">Eğitimler ' + ico('chev', 'chev') + '</a>' +
            '<button class="mega__toggle" type="button" aria-label="Eğitimler menüsünü aç" aria-expanded="false">' + ico('chev') + '</button>' +
            '<div class="mega"><div class="container mega__in">' + megaHTML +
              '<div class="mega__promo"><a class="mega__card" href="tanisma-sinavi.html">' + KART_CIZIM +
                '<span class="mega__card-body"><b>Düzeyinizi Ücretsiz Öğrenin</b>' +
                '<span>Tanışma sınavıyla eksik konularınızı belirleyelim, size en uygun programı birlikte seçelim.</span>' +
                '<em>Tanışma Sınavına Başvur ' + ico('chev', 'chev-r') + '</em></span>' +
              '</a></div>' +
            '</div></div>' +
          '</div>' +
          '<a class="nav__link' + aktif('blog') + '" href="blog.html">Blog</a>' +
          '<a class="nav__link nav__only-mobile' + aktif('tanisma') + '" href="tanisma-sinavi.html">Ücretsiz Tanışma Sınavı</a>' +
          '<a class="nav__cta" href="iletisim.html">İletişime Geçin</a>' +
        '</nav>' +
        '<div class="header__cta">' +
          '<a class="btn btn--solid" href="iletisim.html">İletişime Geçin</a>' +
          '<a class="btn btn--ghost" href="tanisma-sinavi.html">Ücretsiz Tanışma Sınavı</a>' +
        '</div>' +
        '<button class="nav__toggle" type="button" aria-label="Menüyü aç" aria-controls="nav" aria-expanded="false">' + ico('menu') + '</button>' +
      '</div></header>' +
    '</div>';

  SITE.footerHTML = function () {
    return '<footer class="footer"><div class="container">' +
      '<div class="footer__top">' +
        '<a class="logo" href="index.html" aria-label="' + SITE.ad + '">' + LOGO + '</a>' +
        '<div class="footer__social">' + sosyalHTML() + '</div>' +
      '</div>' +
      '<div class="footer__cols">' +
        '<div><h4>Eğitimlerimiz</h4>' + SITE.programlar.map(function (p) { return '<a href="' + p.sayfa + '">' + p.ad + '</a>'; }).join('') + '</div>' +
        '<div><h4>Kurumsal</h4>' +
          '<a href="hakkimizda.html">Hakkımızda</a><a href="index.html#neden">Neden Çağdaş Çizgi?</a><a href="blog.html">Blog</a>' +
          '<a href="index.html#yorumlar">Öğrenci Memnuniyeti</a><a href="tanisma-sinavi.html">Ücretsiz Tanışma Sınavı</a><a href="iletisim.html">İletişim</a></div>' +
        '<div><h4>Yasal</h4>' +
          '<a href="aydinlatma-metni.html">Aydınlatma Metni</a><a href="kvkk-politikasi.html">KVKK Politikası</a>' +
          '<a href="gizlilik-politikasi.html">Gizlilik Politikası</a><a href="cerez-politikasi.html">Çerez Politikası</a></div>' +
        '<div><h4>Bize Ulaşın</h4>' +
          '<p>' + ico('pin') + '<span data-site="adres"></span></p>' +
          '<p>' + ico('whatsapp') + '<a data-site-href="whatsapp"><span data-site="whatsappYazi"></span></a></p>' +
          '<p>' + ico('mail') + '<a data-site-href="eposta"><span data-site="eposta"></span></a></p>' +
          '<a class="callbox callbox--footer" data-site-href="telefon">' + ico('phone') +
            '<span><small>Hemen danışmanla görüşün</small><b data-site="telefon"></b></span></a>' +
        '</div>' +
      '</div>' +
      '<div class="footer__bottom"><span>© ' + new Date().getFullYear() + ' ' + SITE.kurum + '. Tüm hakları saklıdır.</span></div>' +
    '</div></footer>' +
    '<a class="wa" data-site-href="whatsapp" aria-label="WhatsApp ile yazın">' + ico('whatsapp') + '</a>';
  };

  /* Kampanya şeridi: tarihi geçmemişse HTML döner, yoksa boş metin */
  SITE.kampanyaHTML = function () {
    var k = SITE.kampanya;
    if (!k || (k.bitis && new Date() > new Date(k.bitis + 'T23:59:59'))) return '';
    return '<div class="container promo__in">' +
      '<div class="promo__head"><span class="promo__tag">' + k.etiket + '</span>' +
        '<p class="promo__big"><b>' + k.vurgu + '</b>' + k.devam + '</p></div>' +
      '<ul class="promo__list">' +
        '<li>' + ico('calendar') + '<span>' + k.sonGun + '</span></li>' +
        '<li>' + ico('gift') + '<span>' + k.hediye + '</span></li>' +
      '</ul>' +
      '<div class="promo__btns">' +
        '<a class="btn btn--light" href="iletisim.html">Hemen Bilgi Alın</a>' +
        '<a class="btn btn--ghost" data-site-href="whatsapp">' + ico('whatsapp') + 'WhatsApp’tan Yazın</a>' +
      '</div>' +
    '</div>';
  };

  // Üst menü, bu <script> etiketinin bulunduğu yere (sayfanın en başına) yerleştirilir.
  document.currentScript.insertAdjacentHTML('beforebegin', header);
  SITE.doldur(document.getElementById('siteHead'));
})();
