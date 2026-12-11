// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var MULAI = new Date('2027-06-12T08:00:00+07:00');
var $ = function (id) { return document.getElementById(id); };

// SEKSI: sampul
(function () {
  var s = $('sampul'), h = $('halaman'), tamu = new URLSearchParams(location.search).get('to');
  if (tamu) document.querySelector('[data-tamu]').textContent = $('nama').value = tamu.slice(0, 60);
  s.hidden = false; h.inert = true;
  $('buka').addEventListener('click', function () {
    s.classList.add('pergi'); h.inert = false;
    setTimeout(function () { s.hidden = true; }, 1100);
  });
})();

// SEKSI: hitung mundur
(function () {
  function tik() {
    var t = Math.max(0, Math.floor((MULAI - Date.now()) / 1000));
    $('h').textContent = Math.floor(t / 86400);
    $('j').textContent = Math.floor(t / 3600) % 24;
    $('m').textContent = Math.floor(t / 60) % 60;
    $('d').textContent = t % 60;
  }
  tik(); setInterval(tik, 1000);
})();

// SEKSI: reveal dan kelopak
(function () {
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampak'); io.unobserve(e.target); } });
  });
  document.querySelectorAll('.muncul').forEach(function (el) { io.observe(el); });
  for (var i = 0; i < 7; i++) {
    var k = document.createElement('i');
    k.className = 'kelopak'; k.setAttribute('aria-hidden', 'true');
    k.style.left = (i * 15 + 3) + '%'; k.style.animationDelay = (-i * 1.9) + 's';
    document.body.appendChild(k);
  }
})();

// SEKSI: kalender, rsvp, kado
(function () {
  $('kalender').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
    encodeURIComponent('Pernikahan Sekar & Bima') + '&dates=20270612T010000Z/20270612T070000Z&location=' +
    encodeURIComponent('Pendopo Kenanga, Yogyakarta');
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nama = $('nama').value.trim();
    $('galat').textContent = nama ? '' : 'Mohon isi nama Anda.';
    $('nama').setAttribute('aria-invalid', String(!nama));
    if (!nama) return $('nama').focus();
    var hadir = document.querySelector('[name=hadir]:checked').value;
    var teks = 'Konfirmasi undangan Sekar & Bima\nNama: ' + nama + '\nKehadiran: ' + hadir +
      (hadir === 'Hadir' ? '\nJumlah: ' + $('jml').value : '') + '\nUcapan: ' + $('doa').value.trim();
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
  $('salin').addEventListener('click', function () {
    var no = $('norek').textContent.replace(/\s/g, '');
    function gagal() { $('status').textContent = 'Gagal menyalin, silakan salin manual.'; }
    if (!navigator.clipboard) return gagal();
    navigator.clipboard.writeText(no).then(function () { $('status').textContent = 'Nomor tersalin.'; }, gagal);
  });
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
