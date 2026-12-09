(function () {
  // SEKSI: konfigurasi (GANTI nomor WhatsApp klien: format 62, tanpa + dan tanpa 0 di depan)
  var WA_NUMBER = '6281234567890';
  var WA_TEXT = 'Halo Dapur Pelita, saya ingin bertanya.';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine)').matches;
  var rp = function (n) { return 'Rp' + n.toLocaleString('id-ID'); };
  var wa = function (t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t); };

  // SEKSI: tautan whatsapp
  $$('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa || WA_TEXT); a.target = '_blank'; a.rel = 'noopener'; });

  // SEKSI: menu layar penuh (mobile)
  var burger = $('#burger'), root = document.documentElement;
  function tutup() { root.classList.remove('buka'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Buka menu'); }
  burger.addEventListener('click', function () {
    var b = root.classList.toggle('buka');
    burger.setAttribute('aria-expanded', b); burger.setAttribute('aria-label', b ? 'Tutup menu' : 'Buka menu');
  });
  $$('.nav-links a').forEach(function (a) { a.addEventListener('click', tutup); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') tutup(); });

  // SEKSI: reveal
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15 });
  $$('.rv,[data-lines]').forEach(function (el) { io.observe(el); });

  // SEKSI: sorotan kursor (hanya desktop)
  var glow = $('#glow');
  if (desk && !reduce) addEventListener('pointermove', function (e) {
    glow.classList.add('on');
    glow.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
  }, { passive: true });

  // SEKSI: tombol magnetik (hanya desktop)
  if (desk && !reduce) $$('[data-mag]').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX - r.left - r.width / 2) * .2) + 'px ' + ((e.clientY - r.top - r.height / 2) * .3) + 'px';
    });
    b.addEventListener('pointerleave', function () { b.style.translate = ''; });
  });

  // SEKSI: filter menu
  var tabs = $$('.tabs button'), ind = $('.ind'), rows = $$('#list li'), aktif = tabs[0];
  function pilih(b) {
    aktif = b;
    tabs.forEach(function (t) { t.setAttribute('aria-pressed', t === b); });
    rows.forEach(function (r) { r.hidden = r.dataset.k !== b.dataset.k; });
    ind.style.setProperty('--x', b.offsetLeft + 'px');
    ind.style.setProperty('--w', b.offsetWidth);
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { pilih(b); }); });
  pilih(aktif);
  addEventListener('resize', function () { pilih(aktif); });

  // SEKSI: ulasan
  var qf = $$('.qf'), qb = $$('.qtabs button');
  qb.forEach(function (b, i) {
    b.addEventListener('click', function () {
      qb.forEach(function (x, j) { x.setAttribute('aria-pressed', i === j); qf[j].classList.toggle('on', i === j); });
    });
  });

  // SEKSI: kalkulator katering
  var jml = $('#jml'), tgl = $('#tgl'), terr = $('#terr');
  tgl.min = new Date().toISOString().slice(0, 10);
  function paket() { return $('input[name=paket]:checked'); }
  function hitung() {
    var p = paket(), min = +p.dataset.min;
    jml.min = min;
    if (+jml.value < min) jml.value = min;
    $('#jmlv').textContent = jml.value;
    $('#est').textContent = rp(+p.dataset.h * jml.value);
    $('#cat').textContent = 'Minimal ' + min + ' porsi untuk paket ini. Belum termasuk ongkir. Harga adalah contoh.';
  }
  $$('input[name=paket]').forEach(function (r) { r.addEventListener('change', hitung); });
  jml.addEventListener('input', hitung);
  tgl.addEventListener('input', function () { tgl.removeAttribute('aria-invalid'); terr.textContent = ''; });
  hitung();
  $('#kirim').addEventListener('click', function () {
    if (!tgl.value || tgl.value < tgl.min) {
      terr.textContent = 'Pilih tanggal acara, mulai hari ini.';
      tgl.setAttribute('aria-invalid', 'true'); tgl.focus(); return;
    }
    var p = paket();
    window.open(wa('Halo Dapur Pelita, saya ingin minta penawaran katering:\n- Paket: ' + p.value + '\n- Jumlah: ' + jml.value + ' porsi\n- Tanggal acara: ' + tgl.value + '\n- Perkiraan: ' + $('#est').textContent), '_blank', 'noopener');
  });

  // SEKSI: slot gambar
  (function () {
    var EXT = ['webp', 'png', 'jpg', 'jpeg', 'svg', 'gif', 'avif'];
    document.querySelectorAll('img[data-gambar]').forEach(function (img) {
      var slot = img.closest('[data-slot]'), i = 0;
      function coba() {
        if (i >= EXT.length) { img.hidden = true; if (slot) slot.classList.add('kosong'); return; }
        img.src = 'gambar/' + img.dataset.gambar + '.' + EXT[i++];
      }
      img.addEventListener('error', coba);
      img.addEventListener('load', function () { img.hidden = false; if (slot) slot.classList.remove('kosong'); });
      coba();
    });
  })();
})();
