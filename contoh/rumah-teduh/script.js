// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var $ = function (id) { return document.getElementById(id); };

// SEKSI: napas (siklus 10 detik: tarik 4, tahan 1, embus 5)
(function () {
  var jeda = [], awal = $('aba').textContent;
  function stop(pesan) {
    jeda.forEach(clearTimeout); jeda = [];
    $('napas').classList.remove('bernapas');
    $('mulai').textContent = 'Mulai'; $('mulai').setAttribute('aria-pressed', 'false');
    $('aba').textContent = pesan;
  }
  function nanti(ms, teks) { jeda.push(setTimeout(function () { $('aba').textContent = teks; }, ms)); }
  $('mulai').addEventListener('click', function () {
    if (jeda.length) return stop(awal);
    $('napas').classList.add('bernapas');
    this.textContent = 'Berhenti'; this.setAttribute('aria-pressed', 'true');
    for (var i = 0; i < 6; i++) {
      nanti(i * 10000, 'Tarik napas'); nanti(i * 10000 + 4000, 'Tahan'); nanti(i * 10000 + 5000, 'Embuskan');
    }
    jeda.push(setTimeout(function () { stop('Selesai. Semoga terasa lebih ringan.'); }, 60000));
  });
})();

// SEKSI: reservasi
(function () {
  var h = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
  $('tgl').min = h.getFullYear() + '-' + p(h.getMonth() + 1) + '-' + p(h.getDate());
  function data() {
    var r = document.querySelector('[name=r]:checked'), total = r.dataset.h * $('durasi').value, tambah = [];
    document.querySelectorAll('#form [type=checkbox]:checked').forEach(function (c) { total += +c.dataset.h; tambah.push(c.value); });
    return { ritual: r.value, tambah: tambah, total: 'Rp' + total.toLocaleString('id-ID') };
  }
  function hitung() { $('total').textContent = data().total; }
  $('form').addEventListener('change', hitung); hitung();
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nama = $('nama').value.trim(), tgl = $('tgl').value;
    var salah = !tgl || tgl < $('tgl').min ? $('tgl') : !nama ? $('nama') : null;
    $('galat').textContent = !salah ? '' : salah.id === 'tgl' ? 'Pilih tanggal hari ini atau sesudahnya.' : 'Mohon isi nama Anda.';
    $('tgl').setAttribute('aria-invalid', String(salah === $('tgl')));
    $('nama').setAttribute('aria-invalid', String(salah === $('nama')));
    if (salah) return salah.focus();
    var d = data();
    var teks = 'Reservasi Rumah Teduh\nNama: ' + nama + '\nRitual: ' + d.ritual + ', ' + $('durasi').selectedOptions[0].text +
      (d.tambah.length ? '\nTambahan: ' + d.tambah.join(', ') : '') + '\nJadwal: ' + tgl + ' pukul ' + $('jam').value + '\nPerkiraan: ' + d.total;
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
