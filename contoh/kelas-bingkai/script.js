// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var $ = function (id) { return document.getElementById(id); };

// SEKSI: pembanding
$('geser').addEventListener('input', function () {
  document.querySelector('.banding').style.setProperty('--pos', this.value + '%');
});

// SEKSI: estimasi belajar
(function () {
  var total = 0;
  document.querySelectorAll('[data-jam]').forEach(function (d) { total += +d.dataset.jam; });
  function hitung() {
    var j = +$('waktu').value;
    $('jamnya').textContent = j + ' jam';
    $('estimasi').textContent = 'Materi ' + total + ' jam selesai dalam sekitar ' + Math.ceil(total / j) + ' minggu.';
  }
  $('waktu').addEventListener('input', hitung); hitung();
})();

// SEKSI: daftar
$('form').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = $('nama').value.trim();
  $('galat').textContent = nama ? '' : 'Mohon isi nama Anda.';
  $('nama').setAttribute('aria-invalid', String(!nama));
  if (!nama) return $('nama').focus();
  var teks = 'Saya ingin daftar Kelas Bingkai\nNama: ' + nama + '\nPonsel: ' + ($('hp').value.trim() || 'belum diisi');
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
