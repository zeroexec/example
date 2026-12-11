// Konfigurasi (contoh)
var WA_NUMBER = '6281234567890';
var SESI = [
  ['09.00', 'Pemasaran', 'Membuat pelanggan kembali', 'Nadia Rahma'],
  ['10.30', 'Produk', 'Menguji ide dalam seminggu', 'Yoga Pratama'],
  ['13.00', 'Keuangan', 'Arus kas tanpa pusing', 'Maya Lim'],
  ['14.30', 'Pemasaran', 'Klinik konten jualan', 'Nadia Rahma'],
  ['15.45', 'Produk', 'Bedah produk peserta', 'Yoga Pratama']
];
var $ = function (id) { return document.getElementById(id); };
function el(tag, teks) { var e = document.createElement(tag); e.textContent = teks; return e; }

// SEKSI: kata terpecah
(function () {
  var h = document.querySelector('[data-pecah]'), kata = h.textContent.split(' ');
  h.textContent = '';
  kata.forEach(function (k, i) {
    var s = el('span', k); s.className = 'kata'; s.style.animationDelay = i * 90 + 'ms';
    h.append(s, ' ');
  });
})();

// SEKSI: agenda
var ditandai = [];
(function () {
  SESI.forEach(function (s) {
    var li = el('li', ''), b = el('button', 'Tandai');
    li.dataset.topik = s[1];
    b.type = 'button'; b.className = 'tandai'; b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', 'Tandai sesi ' + s[2]);
    b.onclick = function () {
      var i = ditandai.indexOf(s[2]), on = i < 0;
      if (on) ditandai.push(s[2]); else ditandai.splice(i, 1);
      b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Ditandai' : 'Tandai';
      $('pilihan').textContent = ditandai.length ? ditandai.length + ' sesi ditandai, ikut terkirim saat mendaftar.' : 'Belum ada sesi ditandai.';
    };
    li.append(el('time', s[0]), el('h3', s[2]), el('p', s[1] + ' · ' + s[3]), b);
    $('sesi').appendChild(li);
  });
  ['Semua', 'Pemasaran', 'Produk', 'Keuangan'].forEach(function (t, i) {
    var b = el('button', t);
    b.type = 'button'; b.setAttribute('aria-pressed', String(!i));
    b.onclick = function () {
      $('filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $('sesi').querySelectorAll('li').forEach(function (li) { li.hidden = t !== 'Semua' && li.dataset.topik !== t; });
    };
    $('filter').appendChild(b);
  });
})();

// SEKSI: tiket
(function () {
  function data() {
    var t = document.querySelector('[name=tiket]:checked');
    var n = Math.min(10, Math.max(1, Math.floor(+$('jml').value) || 1));
    return { jenis: t.value, n: n, total: 'Rp' + (n * t.dataset.harga).toLocaleString('id-ID') };
  }
  function hitung() { $('total').textContent = data().total; }
  $('form').addEventListener('input', hitung);
  $('jml').addEventListener('change', function () { $('jml').value = data().n; });
  hitung();
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nama = $('nama').value.trim(), d = data();
    $('galat').textContent = nama ? '' : 'Mohon isi nama pendaftar.';
    $('nama').setAttribute('aria-invalid', String(!nama));
    if (!nama) return $('nama').focus();
    var teks = 'Daftar Temu Rintis 2027\nNama: ' + nama + '\nTiket: ' + d.jenis + ' x ' + d.n + '\nTotal: ' + d.total +
      (ditandai.length ? '\nSesi: ' + ditandai.join(', ') : '');
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
})();

// SEKSI: progres scroll
(function () {
  var antre = false;
  addEventListener('scroll', function () {
    if (antre) return; antre = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      $('progres').style.transform = 'scaleX(' + (h ? scrollY / h : 0) + ')'; antre = false;
    });
  }, { passive: true });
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
