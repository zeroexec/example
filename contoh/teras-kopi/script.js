(function () {
  // SEKSI: konfigurasi (GANTI nomor WhatsApp klien: format 62, tanpa + dan tanpa 0 di depan)
  var WA_NUMBER = '6281234567890';
  var WA_TEXT = 'Halo Teras Kopi, saya ingin memesan.';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function waLink(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  // SEKSI: tombol WhatsApp
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waLink(WA_TEXT);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // SEKSI: menu mobile
  var toggle = document.getElementById('toggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menu.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () {
    setMenu(!menu.classList.contains('open'));
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
  });

  // SEKSI: scroll reveal (sekali saja)
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revealIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { revealIO.observe(el); });
  }

  // SEKSI: kalimat penegas (kata menyala satu per satu)
  var tagline = document.querySelector('[data-words]');
  if (tagline) {
    var words = tagline.textContent.trim().split(/\s+/);
    tagline.textContent = '';
    var spans = words.map(function (w) {
      var s = document.createElement('span');
      s.className = 'w' + (reduce ? ' on' : '');
      s.textContent = w;
      tagline.appendChild(s);
      tagline.appendChild(document.createTextNode(' '));
      return s;
    });
    if (!reduce && 'IntersectionObserver' in window) {
      var wordIO = new IntersectionObserver(function (entries) {
        var hits = entries.filter(function (e) {
          return e.isIntersecting || e.boundingClientRect.bottom < 0;
        });
        hits.sort(function (a, b) {
          return spans.indexOf(a.target) - spans.indexOf(b.target);
        });
        hits.forEach(function (e, i) {
          e.target.style.transitionDelay = (i * 60) + 'ms';
          e.target.classList.add('on');
          wordIO.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -40% 0px', threshold: 0 });
      spans.forEach(function (s) { wordIO.observe(s); });
    }
  }

  // SEKSI: penanda menu aktif
  var links = document.querySelectorAll('.nav-links a, .menu a[href^="#"]');
  var sections = ['manfaat', 'cara', 'ulasan', 'faq']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) {
            a.setAttribute('aria-current', 'true');
          } else {
            a.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { navIO.observe(s); });
  }

  // SEKSI: validasi form
  var form = document.getElementById('form');
  var status = document.getElementById('status');

  function setError(field, message) {
    var box = document.getElementById('err-' + field.name);
    box.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';

    var nama = form.elements.nama;
    var hp = form.elements.hp;
    var pesan = form.elements.pesan;

    var digits = hp.value.replace(/[\s\-]/g, '');
    var okNama = setError(nama, nama.value.trim().length < 2 ? 'Isi nama Anda, minimal 2 huruf.' : '');
    var okHp = setError(hp, /^(\+?62|0)8\d{8,11}$/.test(digits) ? '' : 'Nomor WhatsApp tidak valid. Contoh: 0812 3456 7890.');
    var okPesan = setError(pesan, pesan.value.trim().length < 3 ? 'Tulis pesanan Anda, misalnya 2 es kopi susu.' : '');

    if (!(okNama && okHp && okPesan)) {
      (!okNama ? nama : !okHp ? hp : pesan).focus();
      return;
    }

    var text = 'Halo Teras Kopi, saya ' + nama.value.trim() +
      '. Pesanan: ' + pesan.value.trim() +
      '. Nomor saya ' + hp.value.trim() + '.';
    window.open(waLink(text), '_blank', 'noopener');
    status.textContent = 'Pesanan disiapkan. WhatsApp akan terbuka agar Anda bisa mengirimnya.';
    form.reset();
  });
})();
