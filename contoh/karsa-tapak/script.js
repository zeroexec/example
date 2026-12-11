// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var $ = function (id) { return document.getElementById(id); };
var semua = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
var diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

// SEKSI: halaman dan menu
(function () {
  var akar = document.documentElement;
  akar.classList.add('js');
  function menu(buka) { akar.classList.toggle('buka', buka); $('burger').setAttribute('aria-expanded', String(buka)); }
  function hitung(el) {
    var akhir = +el.dataset.hitung, mulai;
    if (diam) return;
    requestAnimationFrame(function gerak(t) {
      mulai = mulai || t;
      var k = Math.min(1, (t - mulai) / 1200);
      el.textContent = Math.round(akhir * k * (2 - k));
      if (k < 1) requestAnimationFrame(gerak);
    });
  }
  function tampil(pindah) {
    var hal = semua('.hal').filter(function (h) { return '#' + h.id === location.hash; })[0] || $('beranda');
    semua('.hal').forEach(function (h) { h.classList.toggle('aktif', h === hal); });
    semua('#menu a').forEach(function (a) {
      if (a.hash === '#' + hal.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = hal.dataset.judul + ' | PT Karsa Tapak (contoh)';
    hal.querySelectorAll('[data-hitung]').forEach(hitung);
    menu(false);
    if (pindah) { hal.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); }
  }
  $('burger').addEventListener('click', function () { menu(!akar.classList.contains('buka')); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
  addEventListener('hashchange', function () { tampil(true); });
  tampil(false);
})();

// SEKSI: filter proyek
semua('.saring button').forEach(function (b) {
  b.addEventListener('click', function () {
    semua('.saring button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    semua('.proyek article').forEach(function (a) { a.hidden = b.textContent !== 'Semua' && a.dataset.k !== b.textContent; });
  });
});

// SEKSI: kontak
semua('[data-perlu]').forEach(function (a) {
  a.addEventListener('click', function () { $('perlu').value = a.dataset.perlu; });
});
$('form').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = $('nama').value.trim();
  $('galat').textContent = nama ? '' : 'Mohon isi nama Anda.';
  $('nama').setAttribute('aria-invalid', String(!nama));
  if (!nama) return $('nama').focus();
  var teks = 'Halo Karsa Tapak\nNama: ' + nama + '\nKebutuhan: ' + $('perlu').value + '\nProyek: ' + $('pesan').value.trim();
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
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
