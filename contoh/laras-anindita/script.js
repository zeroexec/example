// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var $ = function (id) { return document.getElementById(id); };
var semua = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

// SEKSI: halaman
(function () {
  document.documentElement.classList.add('js');
  function tampil(pindah) {
    var hal = semua('.hal').filter(function (h) { return '#' + h.id === location.hash; })[0] || $('karya');
    semua('.hal').forEach(function (h) { h.classList.toggle('aktif', h === hal); });
    semua('nav a:not(.merek)').forEach(function (a) {
      if (a.hash === '#' + hal.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (pindah) { hal.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); }
  }
  addEventListener('hashchange', function () { tampil(true); });
  tampil(false);
})();

// SEKSI: karya (filter, dialog, label kursor)
semua('.saring button').forEach(function (b) {
  b.addEventListener('click', function () {
    semua('.saring button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    semua('article').forEach(function (a) { a.hidden = b.textContent !== 'Semua' && a.dataset.k !== b.textContent; });
  });
});
semua('article').forEach(function (a) {
  a.querySelector('button').addEventListener('click', function () {
    $('r-judul').textContent = this.textContent;
    $('r-isi').replaceChildren(a.querySelector('template').content.cloneNode(true));
    $('tempel').classList.remove('ada');
    $('rinci').showModal();
  });
  a.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    $('tempel').classList.add('ada');
    $('tempel').style.transform = 'translate(' + (e.clientX + 14) + 'px,' + (e.clientY + 14) + 'px)';
  });
  a.addEventListener('pointerleave', function () { $('tempel').classList.remove('ada'); });
});

// SEKSI: kontak
$('salin').addEventListener('click', function () {
  function gagal() { $('status').textContent = 'Gagal menyalin, silakan salin manual.'; }
  if (!navigator.clipboard) return gagal();
  navigator.clipboard.writeText($('surel').textContent).then(function () { $('status').textContent = 'Email tersalin.'; }, gagal);
});
$('form').addEventListener('submit', function (e) {
  e.preventDefault();
  var pesan = $('pesan').value.trim();
  $('galat').textContent = pesan ? '' : 'Tulis sedikit tentang proyek Anda.';
  $('pesan').setAttribute('aria-invalid', String(!pesan));
  if (!pesan) return $('pesan').focus();
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent('Halo Laras, ' + pesan), '_blank', 'noopener');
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
