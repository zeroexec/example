// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var AWAL = [250000, -80000, 175000, 320000, -150000, 210000];
var $ = function (id) { return document.getElementById(id); };
var rp = function (n) { return (n < 0 ? '-Rp' : 'Rp') + Math.abs(n).toLocaleString('id-ID'); };

// SEKSI: demo kas
(function () {
  var data = AWAL.slice();
  for (var i = 0; i < 8; i++) $('grafik').appendChild(document.createElement('i'));
  function gambar() {
    var akhir = data.slice(-8), maks = Math.max.apply(null, akhir.map(Math.abs));
    $('saldo').textContent = rp(data.reduce(function (a, b) { return a + b; }, 0));
    $('grafik').querySelectorAll('i').forEach(function (b, i) {
      var v = akhir[i] || 0;
      b.style.transform = 'scaleY(' + Math.abs(v) / maks + ')';
      b.className = v < 0 ? 'keluar' : '';
    });
    $('riwayat').textContent = '';
    data.slice(-3).reverse().forEach(function (v) {
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
      a.textContent = v < 0 ? 'Keluar' : 'Masuk'; b.textContent = rp(v);
      li.append(a, b); $('riwayat').appendChild(li);
    });
  }
  $('catat').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = Math.floor(+$('nominal').value), ok = n > 0 && n <= 1e9;
    $('galat1').textContent = ok ? '' : 'Isi nominal antara 1 dan 1.000.000.000.';
    $('nominal').setAttribute('aria-invalid', String(!ok));
    if (!ok) return $('nominal').focus();
    data.push(n * (e.submitter ? +e.submitter.value : 1));
    $('nominal').value = ''; gambar();
  });
  gambar();
})();

// SEKSI: harga dan daftar
(function () {
  function harga() {
    var th = $('tahunan').checked;
    document.querySelectorAll('.harga').forEach(function (p) {
      p.firstChild.textContent = rp(+p.firstChild.dataset[th ? 'tahun' : 'bulan']);
      p.lastChild.textContent = th ? ' per tahun' : ' per bulan';
    });
  }
  $('tahunan').addEventListener('change', harga); harga();
  document.querySelectorAll('[data-paket]').forEach(function (a) {
    a.addEventListener('click', function () { $('pk').value = a.dataset.paket; });
  });
  $('daftar').addEventListener('submit', function (e) {
    e.preventDefault();
    var u = $('usaha').value.trim();
    $('galat2').textContent = u ? '' : 'Mohon isi nama usaha.';
    $('usaha').setAttribute('aria-invalid', String(!u));
    if (!u) return $('usaha').focus();
    var teks = 'Saya ingin mencoba AlirKas\nUsaha: ' + u + '\nPaket: ' + $('pk').value +
      '\nPembayaran: ' + ($('tahunan').checked ? 'tahunan' : 'bulanan');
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
