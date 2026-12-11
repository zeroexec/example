// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var $ = function (id) { return document.getElementById(id); };
var rp = function (n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); };

// SEKSI: tab tipe
(function () {
  var tab = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function pilih(b) {
    tab.forEach(function (t) {
      var on = t === b;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      $(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tab.forEach(function (t, i) {
    t.addEventListener('click', function () { pilih(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var n = tab[(i + d + tab.length) % tab.length]; pilih(n); n.focus();
    });
  });
})();

// SEKSI: simulasi kpr (anuitas)
(function () {
  function hitung() {
    var harga = +$('unit').value, dp = +$('dp').value, th = +$('tenor').value, bunga = +$('bunga').value;
    var pokok = harga * (1 - dp / 100), r = bunga / 1200, n = th * 12;
    $('cicil').textContent = rp(pokok * r / (1 - Math.pow(1 + r, -n)));
    $('rinci').textContent = 'Uang muka ' + rp(harga * dp / 100) + ', pinjaman ' + rp(pokok) + '. Belum termasuk biaya akad.';
    $('v-dp').textContent = dp + '%';
    $('v-tenor').textContent = th + ' tahun';
    $('v-bunga').textContent = bunga.toLocaleString('id-ID') + '%';
  }
  $('hitung').addEventListener('input', hitung);
  document.querySelectorAll('[data-harga]').forEach(function (a) {
    a.addEventListener('click', function () { $('unit').value = a.dataset.harga; hitung(); });
  });
  hitung();
})();

// SEKSI: survei
(function () {
  var h = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
  $('tgl').min = h.getFullYear() + '-' + p(h.getMonth() + 1) + '-' + p(h.getDate());
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nama = $('nama').value.trim(), tgl = $('tgl').value;
    var salah = !nama ? $('nama') : !tgl || tgl < $('tgl').min ? $('tgl') : null;
    $('galat').textContent = !salah ? '' : salah.id === 'nama' ? 'Mohon isi nama Anda.' : 'Pilih tanggal hari ini atau sesudahnya.';
    $('nama').setAttribute('aria-invalid', String(salah === $('nama')));
    $('tgl').setAttribute('aria-invalid', String(salah === $('tgl')));
    if (salah) return salah.focus();
    var teks = 'Jadwal survei Lembah Asri\nNama: ' + nama + '\nTanggal: ' + tgl + '\nUnit: ' + $('unit').selectedOptions[0].text;
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
})();

// SEKSI: garis judul
(function () {
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampak'); io.unobserve(e.target); } });
  });
  document.querySelectorAll('section').forEach(function (el) { io.observe(el); });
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
