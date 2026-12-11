// SEKSI: konfigurasi
var WA_NUMBER = '6281234567890';
var WA_AWAL = 'Halo Kumis Kawan, ';
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var hoverOK = matchMedia('(hover: hover) and (pointer: fine)').matches;
var html = document.documentElement;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function wa(t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_AWAL + t); }
function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

// SEKSI: whatsapp
$$('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

// SEKSI: menu layar penuh
var bm = $('#bukaMenu');
function menu(b) {
  html.classList.toggle('buka', b);
  bm.setAttribute('aria-expanded', b);
  if (b) $('#menu .x').focus();
}
bm.addEventListener('click', function () { menu(!html.classList.contains('buka')); });
$$('[data-tutup]').forEach(function (e) { e.addEventListener('click', function () { menu(false); bm.focus(); }); });
$$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && html.classList.contains('buka')) { menu(false); bm.focus(); }
});
matchMedia("(min-width: 1024px)").addEventListener('change', function (e) { if (e.matches) menu(false); });
var nav = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    $$('#menu a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(function (s) { nav.observe(s); });

// SEKSI: reveal dan penghitung
function hitung(d) {
  var to = +d.dataset.hitung, fmt = function (n) { return Math.round(n).toLocaleString('id-ID'); };
  if (reduce) { d.textContent = fmt(to); return; }
  var t0 = performance.now();
  (function f(t) {
    var p = Math.min((t - t0) / 1600, 1);
    d.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}
$$('[data-hitung]').forEach(function (d) { d.textContent = '0'; });
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    e.target.classList.add('tampil');
    if (e.target.dataset.hitung) hitung(e.target);
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
$$('.rv,[data-hitung]').forEach(function (e) { io.observe(e); });

// SEKSI: pita
var pi = $('.pita-isi');
pi.innerHTML += pi.innerHTML;

// SEKSI: blob melayang
var para = $$('[data-para]'), tik = false;
function geser() {
  tik = false;
  var y = scrollY;
  if (y > innerHeight * 1.2) return;
  para.forEach(function (e) { e.style.setProperty('--py', (y * e.dataset.para * -1) + 'px'); });
}
if (!reduce) addEventListener('scroll', function () { if (!tik) { tik = true; requestAnimationFrame(geser); } }, { passive: true });

// SEKSI: jejak telapak (desktop)
if (hoverOK && !reduce) {
  var last = 0, sisi = 1;
  addEventListener('pointermove', function (e) {
    var t = performance.now();
    if (t - last < 140) return;
    last = t; sisi *= -1;
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#i-cakar'); s.appendChild(u);
    s.setAttribute('class', 'jejak'); s.setAttribute('aria-hidden', 'true');
    s.style.left = (e.clientX + sisi * 8 - 11) + 'px'; s.style.top = (e.clientY - 11) + 'px';
    s.style.setProperty('--rot', (sisi * 18) + 'deg');
    document.body.appendChild(s);
    setTimeout(function () { s.remove(); }, 1100);
  });
}

// SEKSI: perencana vaksin
// [nama, minggu ideal, minggu toleransi]
var VAKSIN = {
  kucing: [['Obat cacing pertama', 6], ['Vaksin F3 dosis 1', 8], ['Vaksin F3 dosis 2', 12], ['Vaksin rabies', 12], ['Vaksin F3 dosis 3', 16], ['Steril (usia ideal)', 24], ['Booster tahunan', 68]],
  anjing: [['Obat cacing pertama', 6], ['Vaksin DHPPi dosis 1', 8], ['Vaksin DHPPi dosis 2', 12], ['Vaksin rabies', 12], ['Vaksin DHPPi dosis 3', 16], ['Steril (usia ideal)', 28], ['Booster tahunan', 68]],
  kelinci: [['Cek gigi dan kuku', 8], ['Vaksin RHD dosis 1', 10], ['Vaksin RHD dosis 2', 14], ['Steril (usia ideal)', 20], ['Booster tahunan', 62]]
};
function umurTeks(w) { return w < 8 ? 'baru lahir sampai 2 bulan' : 'sekitar ' + Math.round(w / 4.345) + ' bulan'; }
function vaksin() {
  var j = $('input[name=jenis]:checked').value, u = +$('#umur').value, daftar = $('#vlist');
  $('#umur-o').textContent = u + ' minggu';
  $('#umur-n').textContent = umurTeks(u);
  daftar.textContent = '';
  var tampil = VAKSIN[j].filter(function (v) { return v[1] >= u - 4; }).slice(0, 5);
  if (!tampil.length) tampil = VAKSIN[j].slice(-1);
  tampil.forEach(function (v, i) {
    var selisih = v[1] - u, kelas = selisih < -1 ? 'lewat' : selisih <= 1 ? 'sekarang' : 'segera';
    var tgl = new Date(); tgl.setDate(tgl.getDate() + Math.max(selisih, 0) * 7);
    var li = el('li', kelas), b = el('div', 'tgl');
    li.style.setProperty('--i', i);
    b.appendChild(el('strong', '', tgl.getDate())); b.appendChild(document.createTextNode(tgl.toLocaleDateString('id-ID', { month: 'short' })));
    li.appendChild(b);
    li.appendChild(el('b', '', v[0]));
    li.appendChild(el('small', '', kelas === 'lewat' ? 'Cek riwayat dulu' : kelas === 'sekarang' ? 'Waktunya sekarang' : 'Dalam ' + selisih + ' minggu'));
    daftar.appendChild(li);
  });
  var a = $('#v-wa'); a.dataset.wa = 'saya mau buat janji vaksin untuk ' + j + ' umur ' + u + ' minggu.';
  a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener';
}
$('#vform').addEventListener('input', vaksin);
vaksin();

// SEKSI: katalog petshop
var kat = ['Semua', 'Makanan', 'Mainan', 'Perlengkapan'], fl = $('#filter');
kat.forEach(function (k, i) {
  var l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'kat'; r.value = k; r.checked = i === 0;
  l.appendChild(r); l.appendChild(el('span', '', k)); fl.appendChild(l);
  r.addEventListener('change', function () {
    var n = 0;
    $$('#prod .p').forEach(function (p) {
      var ok = k === 'Semua' || p.dataset.kat === k;
      p.hidden = !ok; if (ok) n++;
    });
    $('#kosong').hidden = n > 0;
  });
});

// SEKSI: jam buka
var JAM = [[8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [9, 15]];
(function () {
  var now = new Date(), h = (now.getDay() + 6) % 7, m = now.getHours() + now.getMinutes() / 60, j = JAM[h];
  $$('#jamd li')[h].classList.add('ini');
  var buka = m >= j[0] && m < j[1], st = $('#status');
  st.textContent = buka ? 'Ya, kami buka.' : 'Sedang tutup.';
  st.className = buka ? 'buka' : 'tutup';
})();

// SEKSI: form janji
var fm = $('#form'), tgl = $('#tgl');
(function () { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); tgl.min = d.toISOString().slice(0, 10); })();
function cek(id, salah) {
  var e = $('#' + id), pesan = salah(e.value.trim());
  e.setAttribute('aria-invalid', !!pesan); $('#g-' + id).textContent = pesan || '';
  return !pesan;
}
fm.addEventListener('input', function (e) { var g = e.target.id && $('#g-' + e.target.id); if (g) { e.target.setAttribute('aria-invalid', 'false'); g.textContent = ''; } });
fm.addEventListener('submit', function (e) {
  e.preventDefault();
  var h = [
    cek('nama', function (v) { return v.length < 2 ? 'Tulis namamu, minimal 2 huruf.' : ''; }),
    cek('wa', function (v) { return /^(\+62|62|0)8\d{8,11}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.'; }),
    cek('hewan', function (v) { return v ? '' : 'Pilih jenis hewanmu.'; }),
    cek('tgl', function (v) { return !v ? 'Pilih tanggal kunjungan.' : v < tgl.min ? 'Tanggalnya sudah lewat, pilih hari ini atau sesudahnya.' : ''; })
  ];
  var ids = ['nama', 'wa', 'hewan', 'tgl'], salah = ids.filter(function (id, i) { return !h[i]; });
  if (salah.length) { $('#' + salah[0]).focus(); return; }
  var pesan = 'saya ' + $('#nama').value.trim() + ' (WA ' + $('#wa').value.trim() + ') mau buat janji ' + $('#layanan-s').value.toLowerCase() + ' untuk ' + $('#hewan').value.toLowerCase() + ' pada ' + tgl.value + '.';
  $('#sukses').hidden = false;
  window.open(wa(pesan), '_blank', 'noopener');
});

// SEKSI: detail footer
function bukaHash() {
  try { var t = location.hash && $(location.hash); if (t && t.tagName === 'DETAILS') t.open = true; } catch (x) {}
}
addEventListener('hashchange', bukaHash); bukaHash();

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
