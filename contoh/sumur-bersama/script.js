// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var TARGET = 85000000, TERKUMPUL = 52750000;
var $ = function (id) { return document.getElementById(id); };
var rp = function (n) { return 'Rp' + n.toLocaleString('id-ID'); };

// SEKSI: tangki dan penghitung
(function () {
  var rasio = Math.min(1, TERKUMPUL / TARGET), diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('persen').textContent = Math.round(rasio * 100) + '% dari target (angka contoh)';
  new IntersectionObserver(function (es, io) {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    $('air').style.transform = 'translateY(' + (1 - rasio) * 100 + '%)';
    if (diam) { $('kumpul').textContent = rp(TERKUMPUL); return; }
    var mulai;
    requestAnimationFrame(function gerak(t) {
      mulai = mulai || t;
      var k = Math.min(1, (t - mulai) / 1600);
      $('kumpul').textContent = rp(Math.round(TERKUMPUL * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(gerak);
    });
  }).observe($('air').parentNode);
})();

// SEKSI: donasi
(function () {
  function pilihan() { return +document.querySelector('[name=nom]:checked').value; }
  function nominal() { return pilihan() || Math.floor(+$('lain').value) || 0; }
  function dampak() {
    var n = nominal();
    $('dampak').textContent = n >= 10000 ? rp(n) + ' setara ' + (n / TARGET * 100).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + '% dari target sumur.' : '';
  }
  $('lain').addEventListener('input', function () {
    document.querySelector('[name=nom][value="0"]').checked = true; dampak();
  });
  $('form').addEventListener('change', dampak); dampak();
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = nominal(), nama = $('nama').value.trim(), anon = $('anonim').checked;
    var salah = n < 10000 ? $('lain') : !nama && !anon ? $('nama') : null;
    $('galat').textContent = !salah ? '' : salah.id === 'lain' ? 'Nominal minimal Rp10.000.' : 'Isi nama atau centang sembunyikan nama.';
    $('lain').setAttribute('aria-invalid', String(salah === $('lain')));
    $('nama').setAttribute('aria-invalid', String(salah === $('nama')));
    if (salah) return salah.focus();
    var teks = 'Konfirmasi donasi (contoh) Sumur Bersama\nNama: ' + (anon ? 'Tanpa nama' : nama) + '\nNominal: ' + rp(n);
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
})();

// SEKSI: reveal
(function () {
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampak'); io.unobserve(e.target); } });
  });
  document.querySelectorAll('.muncul').forEach(function (el) { io.observe(el); });
})();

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
