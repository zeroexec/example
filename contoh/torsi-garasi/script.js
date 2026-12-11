var WA_NUMBER = '6281234567890';
var WA_TEXT = 'Halo Torsi Garasi, saya mau tanya servis.';
var GERAK = !matchMedia('(prefers-reduced-motion: reduce)').matches;

// SEKSI: data servis (contoh harga, n = nama, t = interval km, h = harga, m = menit)
var SERVIS = {
  motor: [
    { n: 'Ganti oli mesin', t: 2000, h: 55000, m: 15 },
    { n: 'Filter udara', t: 8000, h: 45000, m: 10 },
    { n: 'Busi', t: 8000, h: 25000, m: 10 },
    { n: 'Servis CVT atau rantai', t: 10000, h: 85000, m: 40 },
    { n: 'Kampas rem', t: 12000, h: 60000, m: 30 },
    { n: 'Minyak rem', t: 20000, h: 40000, m: 20 }
  ],
  mobil: [
    { n: 'Ganti oli mesin', t: 5000, h: 350000, m: 30 },
    { n: 'Filter oli', t: 10000, h: 60000, m: 10 },
    { n: 'Filter udara', t: 20000, h: 120000, m: 15 },
    { n: 'Tune up', t: 20000, h: 250000, m: 60 },
    { n: 'Kampas rem depan', t: 30000, h: 450000, m: 60 },
    { n: 'Busi', t: 40000, h: 320000, m: 30 },
    { n: 'Minyak rem', t: 40000, h: 150000, m: 30 }
  ]
};
var ANTREAN = [{ j: '08.00', s: 0 }, { j: '10.00', s: 2 }, { j: '13.00', s: 4 }, { j: '15.00', s: 1 }];
var KAPASITAS = 4;

// SEKSI: tautan whatsapp
function wa(t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t); }
document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(WA_TEXT); a.target = '_blank'; a.rel = 'noopener'; });

// SEKSI: menu bawah (mobile)
(function () {
  var b = document.getElementById('bukaMenu'), i = b.querySelector('i'), h = document.documentElement;
  function set(on) { h.classList.toggle('buka', on); b.setAttribute('aria-expanded', on); i.className = 'ph ' + (on ? 'ph-x' : 'ph-list'); }
  b.addEventListener('click', function () { set(!h.classList.contains('buka')); });
  document.getElementById('menu').addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();

// SEKSI: kata terpecah
document.querySelectorAll('[data-pecah]').forEach(function (el) {
  el.innerHTML = el.textContent.split(' ').map(function (k, i) { return '<span class="kata" style="--i:' + i + '">' + k + '</span>'; }).join(' ');
});

// SEKSI: reveal dan penghitung odometer
(function () {
  function hitung(el) {
    var akhir = +el.dataset.hitung, t0 = null;
    if (!GERAK) { el.textContent = akhir.toLocaleString('id-ID'); return; }
    requestAnimationFrame(function f(t) {
      t0 = t0 || t; var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(akhir * (1 - Math.pow(1 - p, 4))).toLocaleString('id-ID');
      if (p < 1) requestAnimationFrame(f);
    });
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('on');
      if (e.target.dataset.hitung) hitung(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: .2 });
  document.querySelectorAll('.cek-kepala,.panel,.tl li,.k,blockquote,details').forEach(function (el) { el.classList.add('muncul'); io.observe(el); });
  document.querySelectorAll('[data-hitung]').forEach(function (el) { io.observe(el); });
})();

// SEKSI: progres scroll dan garis proses
(function () {
  var tl = document.querySelector('.tl'), pr = document.getElementById('proses'), jalan = false, lihat = false;
  new IntersectionObserver(function (es) { lihat = es[0].isIntersecting; }).observe(pr);
  function ubah() {
    jalan = false;
    var d = document.documentElement;
    d.style.setProperty('--prog', (scrollY / (d.scrollHeight - innerHeight || 1)).toFixed(3));
    if (lihat) {
      var r = tl.getBoundingClientRect(), p = (innerHeight * .75 - r.top) / r.height;
      tl.style.setProperty('--isi', Math.max(0, Math.min(1, p)).toFixed(3));
    }
  }
  addEventListener('scroll', function () { if (!jalan) { jalan = true; requestAnimationFrame(ubah); } }, { passive: true });
  ubah();
})();

// SEKSI: tilt kartu (desktop)
if (GERAK && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.k').forEach(function (k) {
    k.addEventListener('pointermove', function (e) {
      var r = k.getBoundingClientRect();
      k.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
      k.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -8 + 'deg');
    });
    k.addEventListener('pointerleave', function () { k.style.removeProperty('--rx'); k.style.removeProperty('--ry'); });
  });
}

// SEKSI: cek servis dan antrean
(function () {
  var $ = function (id) { return document.getElementById(id); }, f = $('form');
  var odo = $('odo'), jarak = $('jarak'), list = $('item'), jarum = document.querySelector('.gauge');
  function km(n) { return (+n).toLocaleString('id-ID') + ' km'; }
  function rp(n) { return 'Rp' + n.toLocaleString('id-ID'); }
  function jenis() { return f.querySelector('[name=jenis]:checked').value; }

  $('slot').innerHTML = ANTREAN.map(function (a, i) {
    var sisa = KAPASITAS - a.s;
    return '<label><input type="radio" name="jam" value="' + a.j + '"' + (sisa ? '' : ' disabled') + '><span><b>' + a.j + '</b><small>' +
      (sisa ? 'sisa ' + sisa + ' bay' : 'penuh') + '</small><i style="--isi:' + (a.s / KAPASITAS) + '"></i></span></label>';
  }).join('');

  function bangun() {
    var j = jenis(), o = +odo.value, d = Math.min(+jarak.value, o);
    odo.max = j === 'motor' ? 100000 : 200000;
    $('odoT').textContent = km(o); $('jarakT').textContent = km(jarak.value);
    list.innerHTML = SERVIS[j].map(function (s, i) {
      var due = Math.floor(o / s.t) > Math.floor((o - d) / s.t) || d >= s.t;
      return '<li><label class="' + (due ? 'wajib' : '') + '"><input type="checkbox" value="' + i + '"' + (due ? ' checked' : '') + '><span>' + s.n +
        '<em>' + (due ? 'Sudah waktunya' : 'Tiap ' + km(s.t)) + '</em></span><b>' + rp(s.h) + '</b></label></li>';
    }).join('');
    var oli = SERVIS[j][0].t;
    jarum.style.setProperty('--sudut', (-90 + Math.min(d / (oli * 1.5), 1) * 180) + 'deg');
    total();
  }
  function total() {
    var j = jenis(), pilih = Array.from(list.querySelectorAll(':checked')).map(function (c) { return SERVIS[j][c.value]; });
    $('total').textContent = rp(pilih.reduce(function (a, s) { return a + s.h; }, 0));
    $('durasi').textContent = pilih.reduce(function (a, s) { return a + s.m; }, 0) + ' menit kerja';
    $('jumlahItem').textContent = pilih.length + ' item';
    return pilih;
  }
  f.addEventListener('input', function (e) {
    if (e.target === odo || e.target === jarak || e.target.name === 'jenis') bangun(); else total();
    e.target.removeAttribute('aria-invalid'); $('galat').textContent = '';
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var pilih = total(), jam = f.querySelector('[name=jam]:checked'), salah = null, pesan = '';
    if (!pilih.length) { salah = list.querySelector('input'); pesan = 'Centang minimal satu pekerjaan di rekomendasi.'; }
    else if (!jam) { salah = f.querySelector('[name=jam]:not(:disabled)'); pesan = 'Pilih jam antrean yang masih ada bay kosong.'; }
    else if (!$('nama').value.trim()) { salah = $('nama'); pesan = 'Isi nama kamu.'; }
    else if (!/^[A-Za-z]{1,2}\s?\d{1,4}\s?[A-Za-z]{0,3}$/.test($('nopol').value.trim())) { salah = $('nopol'); pesan = 'Nomor polisi belum sesuai, contoh L 1234 AB.'; }
    $('galat').textContent = pesan;
    if (salah) { salah.setAttribute('aria-invalid', 'true'); salah.focus(); return; }
    var teks = 'Halo Torsi Garasi, saya mau ambil antrean.\nNama: ' + $('nama').value.trim() + '\nKendaraan: ' + jenis() + ', ' + $('nopol').value.trim().toUpperCase() +
      '\nOdometer: ' + km(odo.value) + '\nJam: ' + jam.value + '\nPekerjaan: ' + pilih.map(function (s) { return s.n; }).join(', ') + '\nEstimasi: ' + $('total').textContent;
    window.open(wa(teks), '_blank', 'noopener');
  });
  bangun();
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
