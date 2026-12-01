(function () {
  'use strict';

  var SITE = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer + site geneli alanlar ---------- */
  var footerSlot = $('#site-footer');
  if (footerSlot) footerSlot.outerHTML = SITE.footerHTML();

  // Rakam şeritleri ([data-stats]) ayarlardan üretilir
  $$('[data-stats]').forEach(function (box) {
    box.innerHTML = SITE.rakamlar.map(function (r) {
      var dolu = r.deger !== '' && r.deger != null;
      return '<div class="stat"><span class="stat__num' + (dolu ? '' : ' ph') + '" data-count="' + (dolu ? r.deger : '') + '" data-suffix="' + r.sonek + '" data-prefix="' + (r.onek || '') + '">' +
        (r.onek || '') + (dolu ? Number(r.deger).toLocaleString('tr-TR') : '000') + r.sonek + '</span><span class="stat__label">' + r.etiket + '</span></div>';
    }).join('');
  });

  // Program seçim kutuları ([data-programs])
  var istenen = new URLSearchParams(location.search).get('program');
  $$('select[data-programs]').forEach(function (sel) {
    var secenekler = SITE.programlar.map(function (p) { return p.ad; }).concat(['Ücretsiz Tanışma Sınavı', 'Diğer']);
    sel.innerHTML = '<option value="">Seçiniz</option>' + secenekler.map(function (ad) { return '<option>' + ad + '</option>'; }).join('');
    var varsayilan = istenen || sel.getAttribute('data-default');
    if (varsayilan && secenekler.indexOf(varsayilan) > -1) sel.value = varsayilan;
  });

  // Kampanya şeridi ([data-kampanya]) — tarihi geçmişse gizli kalır
  $$('[data-kampanya]').forEach(function (el) {
    var html = SITE.kampanyaHTML();
    if (html) { el.innerHTML = html; el.hidden = false; }
  });

  // Harita
  var map = $('#map');
  if (map && SITE.harita) {
    map.classList.remove('is-missing');
    map.innerHTML = '<iframe src="' + SITE.harita + '" title="Konum haritası" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  }

  SITE.doldur(document);

  /* ---------- Hero videosu: hareket azaltma açıksa oynatma, ilk karede dur ---------- */
  var heroVideo = $('.hero__bg video');
  if (heroVideo && reduced) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); }

  /* ---------- Üst menü: kaydırınca koyu zemin ---------- */
  var head = $('#siteHead');
  function onScroll() { head.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobil menü ---------- */
  var nav = $('#nav');
  var toggle = $('.nav__toggle');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  $('.nav__close').addEventListener('click', function () { setMenu(false); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !e.target.closest('#nav') && !e.target.closest('.nav__toggle')) setMenu(false);
  });

  /* ---------- Eğitimler açılır menüsü ----------
     Masaüstünde fareyle üzerine gelince / klavye odağıyla CSS açar.
     Dokunmatik ekranda ilk dokunuş menüyü açar; mobil menüde ok düğmesi açıp kapatır. */
  var megaItem = $('.has-mega');
  var megaLink = $('.nav__link', megaItem);
  var megaBtn = $('.mega__toggle', megaItem);
  function setMega(open) {
    megaItem.classList.toggle('is-open', open);
    megaBtn.setAttribute('aria-expanded', String(open));
  }
  megaBtn.addEventListener('click', function () { setMega(!megaItem.classList.contains('is-open')); });
  megaLink.addEventListener('click', function (e) {
    var dokunmatik = window.matchMedia('(hover: none)').matches;
    var masaustu = window.matchMedia('(min-width: 961px)').matches;
    if (dokunmatik && masaustu && !megaItem.classList.contains('is-open')) { e.preventDefault(); setMega(true); }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-mega')) setMega(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setMenu(false);
    setMega(false);
    if (megaItem.contains(document.activeElement)) document.activeElement.blur();
  });

  /* ---------- Kaydırınca belirme ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Sayaçlar ---------- */
  var counters = $$('.stat__num').filter(function (el) { return /^\d+$/.test(el.dataset.count || ''); });
  function runCounter(el) {
    var target = parseInt(el.dataset.count, 10);
    var suffix = el.dataset.suffix || '';
    var prefix = el.dataset.prefix || '';
    var fmt = function (n) { return prefix + n.toLocaleString('tr-TR') + suffix; };
    if (reduced) { el.textContent = fmt(target); return; }
    var start = null;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / 1600, 1);
      el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { el.textContent = (el.dataset.prefix || '') + '0' + (el.dataset.suffix || ''); cio.observe(el); });
  }

  /* ---------- S.S.S. akordeon ---------- */
  $$('.qa').forEach(function (qa, i) {
    var btn = $('button', qa);
    var body = $('.qa__body', qa);
    body.id = 'sss-' + (i + 1);
    btn.setAttribute('aria-controls', body.id);
    btn.addEventListener('click', function () {
      var open = !qa.classList.contains('is-open');
      qa.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- Yorum kaydırıcı ---------- */
  var track = $('#reviewsTrack');
  if (track) {
    $$('.reviews__nav button').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = track.firstElementChild;
        var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        var stepW = card ? card.getBoundingClientRect().width + gap : track.clientWidth;
        track.scrollBy({ left: stepW * Number(b.dataset.dir), behavior: reduced ? 'auto' : 'smooth' });
      });
    });
    /* Bütün kartlar ekrana sığıyorsa oklar gizlenir */
    var trackNav = $('.reviews__nav');
    var navAyar = function () { if (trackNav) trackNav.hidden = track.scrollWidth <= track.clientWidth + 4; };
    navAyar();
    window.addEventListener('resize', navAyar);
  }

  /* ---------- Öğrenci videoları ----------
     Kartlar video dosyasına giden bağlantılardır; betik çalışıyorsa video sayfadan ayrılmadan bir pencerede açılır.
     Video dosyası ancak karta tıklanınca indirilir. */
  var vcards = $$('[data-video]');
  if (vcards.length && window.HTMLDialogElement) {
    var vbox = document.createElement('dialog');
    vbox.className = 'vbox';
    vbox.innerHTML = '<button type="button" class="vbox__close" aria-label="Videoyu kapat"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button>' +
      '<video controls playsinline preload="none"></video>';
    document.body.appendChild(vbox);
    var vplayer = $('video', vbox);
    vcards.forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button) return;
        ev.preventDefault();
        var img = $('img', a);
        vbox.setAttribute('aria-label', a.dataset.baslik || 'Video');
        vplayer.poster = img ? img.currentSrc || img.src : '';
        vplayer.src = a.href;
        vbox.showModal();
        var oynat = vplayer.play();
        if (oynat && oynat.catch) oynat.catch(function () {});
      });
    });
    $('.vbox__close', vbox).addEventListener('click', function () { vbox.close(); });
    vbox.addEventListener('click', function (ev) { if (ev.target === vbox) vbox.close(); });
    vbox.addEventListener('close', function () {
      vplayer.pause();
      vplayer.removeAttribute('src');
      vplayer.load();
    });
  }

  /* ---------- Blog araması ---------- */
  var search = $('#blogSearch');
  if (search) {
    var cards = $$('.bcard');
    var empty = $('#blogEmpty');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLocaleLowerCase('tr-TR');
      var shown = 0;
      cards.forEach(function (c) {
        var hit = !q || c.textContent.toLocaleLowerCase('tr-TR').indexOf(q) > -1;
        c.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  /* ---------- Formlar (form[data-lead]) ----------
     SITE.formAdresi doluysa veriler oraya POST edilir; boşken yalnızca doğrulama yapılır. */
  $$('form[data-lead]').forEach(function (form) {
    var msg = $('.form__msg', form);
    function setMsg(text, cls) { msg.textContent = text; msg.className = 'form__msg' + (cls ? ' ' + cls : ''); }

    function validate() {
      var ok = true;
      $$('input, select, textarea', form).forEach(function (f) {
        var wrap = f.closest('.field, .check');
        if (!wrap) return;
        var valid = f.checkValidity();
        if (valid && f.type === 'tel') valid = f.value.replace(/\D/g, '').length >= 10;
        wrap.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      return ok;
    }
    form.addEventListener('input', function (e) {
      var wrap = e.target.closest('.field, .check');
      if (wrap) wrap.classList.remove('is-invalid');
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) {
        setMsg('Lütfen işaretli alanları kontrol edin.', 'is-err');
        var first = $('.is-invalid input, .is-invalid select, .is-invalid textarea', form);
        if (first) first.focus();
        return;
      }
      if (!SITE.formAdresi) {
        setMsg('Form doğrulandı. (Örnek mesaj: form henüz bir alıcıya bağlı değil, veri gönderilmedi.)', 'is-ok');
        return;
      }
      var btn = $('button[type=submit]', form);
      btn.disabled = true;
      setMsg('Gönderiliyor…');
      fetch(SITE.formAdresi, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          form.reset();
          setMsg('Teşekkürler! En kısa sürede sizi arayacağız.', 'is-ok');
        })
        .catch(function () { setMsg('Gönderilemedi. Lütfen tekrar deneyin veya bizi arayın.', 'is-err'); })
        .then(function () { btn.disabled = false; });
    });
  });
})();
